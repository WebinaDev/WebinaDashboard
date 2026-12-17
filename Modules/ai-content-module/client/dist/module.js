import * as e from "react";
import { createContext as t, createElement as n, forwardRef as r, useContext as i, useEffect as a, useMemo as o, useRef as s, useState as c } from "react";
import { useTranslation as l } from "react-i18next";
import { useMutation as u, useQuery as d, useQueryClient as f } from "@tanstack/react-query";
import { toast as p } from "sonner";
import "react-dom";
import { Fragment as m, jsx as h, jsxs as g } from "react/jsx-runtime";
import { Link as _, useSearchParams as v } from "react-router-dom";
//#region \0rolldown/runtime.js
var y = Object.create, b = Object.defineProperty, x = Object.getOwnPropertyDescriptor, S = Object.getOwnPropertyNames, C = Object.getPrototypeOf, w = Object.prototype.hasOwnProperty, T = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), E = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = S(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !w.call(e, s) && s !== n && b(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = x(t, s)) || r.enumerable
	});
	return e;
}, D = (e, t, n) => (n = e == null ? {} : y(C(e)), E(t || !e || !e.__esModule ? b(n, "default", {
	value: e,
	enumerable: !0
}) : n, e));
//#endregion
//#region node_modules/clsx/dist/clsx.mjs
function O(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") if (Array.isArray(e)) {
		var i = e.length;
		for (t = 0; t < i; t++) e[t] && (n = O(e[t])) && (r && (r += " "), r += n);
	} else for (n in e) e[n] && (r && (r += " "), r += n);
	return r;
}
function k() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = O(e)) && (r && (r += " "), r += t);
	return r;
}
//#endregion
//#region node_modules/class-variance-authority/dist/index.mjs
var ee = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, te = k, A = (e, t) => (n) => {
	if (t?.variants == null) return te(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = ee(t) || ee(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return te(e, a, t?.compoundVariants?.reduce((e, t) => {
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
function ne(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
function re(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = ne(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : ne(e[t], null);
			}
		};
	};
}
function ie(...t) {
	return e.useCallback(re(...t), t);
}
//#endregion
//#region node_modules/@radix-ui/react-primitive/node_modules/@radix-ui/react-slot/dist/index.mjs
/* @__NO_SIDE_EFFECTS__ */
function j(t) {
	let n = /* @__PURE__ */ ae(t), r = e.forwardRef((t, r) => {
		let { children: i, ...a } = t, o = e.Children.toArray(i), s = o.find(oe);
		if (s) {
			let t = s.props.children, i = o.map((n) => n === s ? e.Children.count(t) > 1 ? e.Children.only(null) : e.isValidElement(t) ? t.props.children : null : n);
			return /* @__PURE__ */ h(n, {
				...a,
				ref: r,
				children: e.isValidElement(t) ? e.cloneElement(t, void 0, i) : null
			});
		}
		return /* @__PURE__ */ h(n, {
			...a,
			ref: r,
			children: i
		});
	});
	return r.displayName = `${t}.Slot`, r;
}
/* @__NO_SIDE_EFFECTS__ */
function ae(t) {
	let n = e.forwardRef((t, n) => {
		let { children: r, ...i } = t;
		if (e.isValidElement(r)) {
			let t = P(r), a = N(i, r.props);
			return r.type !== e.Fragment && (a.ref = n ? re(n, t) : t), e.cloneElement(r, a);
		}
		return e.Children.count(r) > 1 ? e.Children.only(null) : null;
	});
	return n.displayName = `${t}.SlotClone`, n;
}
var M = Symbol("radix.slottable");
function oe(t) {
	return e.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === M;
}
function N(e, t) {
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
function P(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
//#endregion
//#region node_modules/@radix-ui/react-primitive/dist/index.mjs
var F = [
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
].reduce((t, n) => {
	let r = /* @__PURE__ */ j(`Primitive.${n}`), i = e.forwardRef((e, t) => {
		let { asChild: i, ...a } = e, o = i ? r : n;
		return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h(o, {
			...a,
			ref: t
		});
	});
	return i.displayName = `Primitive.${n}`, {
		...t,
		[n]: i
	};
}, {});
//#endregion
//#region node_modules/@radix-ui/react-context/dist/index.mjs
function se(t, n = []) {
	let r = [];
	function i(n, i) {
		let a = e.createContext(i), o = r.length;
		r = [...r, i];
		let s = (n) => {
			let { scope: r, children: i, ...s } = n, c = r?.[t]?.[o] || a, l = e.useMemo(() => s, Object.values(s));
			return /* @__PURE__ */ h(c.Provider, {
				value: l,
				children: i
			});
		};
		s.displayName = n + "Provider";
		function c(r, s) {
			let c = s?.[t]?.[o] || a, l = e.useContext(c);
			if (l) return l;
			if (i !== void 0) return i;
			throw Error(`\`${r}\` must be used within \`${n}\``);
		}
		return [s, c];
	}
	let a = () => {
		let n = r.map((t) => e.createContext(t));
		return function(r) {
			let i = r?.[t] || n;
			return e.useMemo(() => ({ [`__scope${t}`]: {
				...r,
				[t]: i
			} }), [r, i]);
		};
	};
	return a.scopeName = t, [i, ce(a, ...n)];
}
function ce(...t) {
	let n = t[0];
	if (t.length === 1) return n;
	let r = () => {
		let r = t.map((e) => ({
			useScope: e(),
			scopeName: e.scopeName
		}));
		return function(t) {
			let i = r.reduce((e, { useScope: n, scopeName: r }) => {
				let i = n(t)[`__scope${r}`];
				return {
					...e,
					...i
				};
			}, {});
			return e.useMemo(() => ({ [`__scope${n.scopeName}`]: i }), [i]);
		};
	};
	return r.scopeName = n.scopeName, r;
}
typeof window < "u" && window.document && window.document.createElement;
function I(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
	return function(r) {
		if (e?.(r), n === !1 || !r.defaultPrevented) return t?.(r);
	};
}
//#endregion
//#region node_modules/@radix-ui/react-use-layout-effect/dist/index.mjs
var le = globalThis?.document ? e.useLayoutEffect : () => {}, ue = e.useInsertionEffect || le;
function de({ prop: t, defaultProp: n, onChange: r = () => {}, caller: i }) {
	let [a, o, s] = fe({
		defaultProp: n,
		onChange: r
	}), c = t !== void 0, l = c ? t : a;
	{
		let n = e.useRef(t !== void 0);
		e.useEffect(() => {
			let e = n.current;
			e !== c && console.warn(`${i} is changing from ${e ? "controlled" : "uncontrolled"} to ${c ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`), n.current = c;
		}, [c, i]);
	}
	return [l, e.useCallback((e) => {
		if (c) {
			let n = pe(e) ? e(t) : e;
			n !== t && s.current?.(n);
		} else o(e);
	}, [
		c,
		t,
		o,
		s
	])];
}
function fe({ defaultProp: t, onChange: n }) {
	let [r, i] = e.useState(t), a = e.useRef(r), o = e.useRef(n);
	return ue(() => {
		o.current = n;
	}, [n]), e.useEffect(() => {
		a.current !== r && (o.current?.(r), a.current = r);
	}, [r, a]), [
		r,
		i,
		o
	];
}
function pe(e) {
	return typeof e == "function";
}
//#endregion
//#region node_modules/@radix-ui/react-presence/dist/index.mjs
function me(t, n) {
	return e.useReducer((e, t) => n[e][t] ?? e, t);
}
var he = (t) => {
	let { present: n, children: r } = t, i = ge(n), a = typeof r == "function" ? r({ present: i.isPresent }) : e.Children.only(r), o = ie(i.ref, ve(a));
	return typeof r == "function" || i.isPresent ? e.cloneElement(a, { ref: o }) : null;
};
he.displayName = "Presence";
function ge(t) {
	let [n, r] = e.useState(), i = e.useRef(null), a = e.useRef(t), o = e.useRef("none"), [s, c] = me(t ? "mounted" : "unmounted", {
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
	return e.useEffect(() => {
		let e = _e(i.current);
		o.current = s === "mounted" ? e : "none";
	}, [s]), le(() => {
		let e = i.current, n = a.current;
		if (n !== t) {
			let r = o.current, i = _e(e);
			t ? c("MOUNT") : i === "none" || e?.display === "none" ? c("UNMOUNT") : c(n && r !== i ? "ANIMATION_OUT" : "UNMOUNT"), a.current = t;
		}
	}, [t, c]), le(() => {
		if (n) {
			let e, t = n.ownerDocument.defaultView ?? window, r = (r) => {
				let o = _e(i.current).includes(CSS.escape(r.animationName));
				if (r.target === n && o && (c("ANIMATION_END"), !a.current)) {
					let r = n.style.animationFillMode;
					n.style.animationFillMode = "forwards", e = t.setTimeout(() => {
						n.style.animationFillMode === "forwards" && (n.style.animationFillMode = r);
					});
				}
			}, s = (e) => {
				e.target === n && (o.current = _e(i.current));
			};
			return n.addEventListener("animationstart", s), n.addEventListener("animationcancel", r), n.addEventListener("animationend", r), () => {
				t.clearTimeout(e), n.removeEventListener("animationstart", s), n.removeEventListener("animationcancel", r), n.removeEventListener("animationend", r);
			};
		} else c("ANIMATION_END");
	}, [n, c]), {
		isPresent: ["mounted", "unmountSuspended"].includes(s),
		ref: e.useCallback((e) => {
			i.current = e ? getComputedStyle(e) : null, r(e);
		}, [])
	};
}
function _e(e) {
	return e?.animationName || "none";
}
function ve(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
//#endregion
//#region node_modules/@radix-ui/react-use-previous/dist/index.mjs
function ye(t) {
	let n = e.useRef({
		value: t,
		previous: t
	});
	return e.useMemo(() => (n.current.value !== t && (n.current.previous = n.current.value, n.current.value = t), n.current.previous), [t]);
}
//#endregion
//#region node_modules/@radix-ui/react-use-size/dist/index.mjs
function be(t) {
	let [n, r] = e.useState(void 0);
	return le(() => {
		if (t) {
			r({
				width: t.offsetWidth,
				height: t.offsetHeight
			});
			let e = new ResizeObserver((e) => {
				if (!Array.isArray(e) || !e.length) return;
				let n = e[0], i, a;
				if ("borderBoxSize" in n) {
					let e = n.borderBoxSize, t = Array.isArray(e) ? e[0] : e;
					i = t.inlineSize, a = t.blockSize;
				} else i = t.offsetWidth, a = t.offsetHeight;
				r({
					width: i,
					height: a
				});
			});
			return e.observe(t, { box: "border-box" }), () => e.unobserve(t);
		} else r(void 0);
	}, [t]), n;
}
//#endregion
//#region node_modules/@radix-ui/react-checkbox/dist/index.mjs
var xe = "Checkbox", [Se, Ce] = se(xe), [we, Te] = Se(xe);
function Ee(t) {
	let { __scopeCheckbox: n, checked: r, children: i, defaultChecked: a, disabled: o, form: s, name: c, onCheckedChange: l, required: u, value: d = "on", internal_do_not_use_render: f } = t, [p, m] = de({
		prop: r,
		defaultProp: a ?? !1,
		onChange: l,
		caller: xe
	}), [g, _] = e.useState(null), [v, y] = e.useState(null), b = e.useRef(!1), x = g ? !!s || !!g.closest("form") : !0, S = {
		checked: p,
		disabled: o,
		setChecked: m,
		control: g,
		setControl: _,
		name: c,
		form: s,
		value: d,
		hasConsumerStoppedPropagationRef: b,
		required: u,
		defaultChecked: Fe(a) ? !1 : a,
		isFormControl: x,
		bubbleInput: v,
		setBubbleInput: y
	};
	return /* @__PURE__ */ h(we, {
		scope: n,
		...S,
		children: Pe(f) ? f(S) : i
	});
}
var De = "CheckboxTrigger", Oe = e.forwardRef(({ __scopeCheckbox: t, onKeyDown: n, onClick: r, ...i }, a) => {
	let { control: o, value: s, disabled: c, checked: l, required: u, setControl: d, setChecked: f, hasConsumerStoppedPropagationRef: p, isFormControl: m, bubbleInput: g } = Te(De, t), _ = ie(a, d), v = e.useRef(l);
	return e.useEffect(() => {
		let e = o?.form;
		if (e) {
			let t = () => f(v.current);
			return e.addEventListener("reset", t), () => e.removeEventListener("reset", t);
		}
	}, [o, f]), /* @__PURE__ */ h(F.button, {
		type: "button",
		role: "checkbox",
		"aria-checked": Fe(l) ? "mixed" : l,
		"aria-required": u,
		"data-state": Ie(l),
		"data-disabled": c ? "" : void 0,
		disabled: c,
		value: s,
		...i,
		ref: _,
		onKeyDown: I(n, (e) => {
			e.key === "Enter" && e.preventDefault();
		}),
		onClick: I(r, (e) => {
			f((e) => Fe(e) ? !0 : !e), g && m && (p.current = e.isPropagationStopped(), p.current || e.stopPropagation());
		})
	});
});
Oe.displayName = De;
var ke = e.forwardRef((e, t) => {
	let { __scopeCheckbox: n, name: r, checked: i, defaultChecked: a, required: o, disabled: s, value: c, onCheckedChange: l, form: u, ...d } = e;
	return /* @__PURE__ */ h(Ee, {
		__scopeCheckbox: n,
		checked: i,
		defaultChecked: a,
		disabled: s,
		required: o,
		onCheckedChange: l,
		name: r,
		form: u,
		value: c,
		internal_do_not_use_render: ({ isFormControl: e }) => /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h(Oe, {
			...d,
			ref: t,
			__scopeCheckbox: n
		}), e && /* @__PURE__ */ h(Ne, { __scopeCheckbox: n })] })
	});
});
ke.displayName = xe;
var Ae = "CheckboxIndicator", je = e.forwardRef((e, t) => {
	let { __scopeCheckbox: n, forceMount: r, ...i } = e, a = Te(Ae, n);
	return /* @__PURE__ */ h(he, {
		present: r || Fe(a.checked) || a.checked === !0,
		children: /* @__PURE__ */ h(F.span, {
			"data-state": Ie(a.checked),
			"data-disabled": a.disabled ? "" : void 0,
			...i,
			ref: t,
			style: {
				pointerEvents: "none",
				...e.style
			}
		})
	});
});
je.displayName = Ae;
var Me = "CheckboxBubbleInput", Ne = e.forwardRef(({ __scopeCheckbox: t, ...n }, r) => {
	let { control: i, hasConsumerStoppedPropagationRef: a, checked: o, defaultChecked: s, required: c, disabled: l, name: u, value: d, form: f, bubbleInput: p, setBubbleInput: m } = Te(Me, t), g = ie(r, m), _ = ye(o), v = be(i);
	e.useEffect(() => {
		let e = p;
		if (!e) return;
		let t = window.HTMLInputElement.prototype, n = Object.getOwnPropertyDescriptor(t, "checked").set, r = !a.current;
		if (_ !== o && n) {
			let t = new Event("click", { bubbles: r });
			e.indeterminate = Fe(o), n.call(e, Fe(o) ? !1 : o), e.dispatchEvent(t);
		}
	}, [
		p,
		_,
		o,
		a
	]);
	let y = e.useRef(Fe(o) ? !1 : o);
	return /* @__PURE__ */ h(F.input, {
		type: "checkbox",
		"aria-hidden": !0,
		defaultChecked: s ?? y.current,
		required: c,
		disabled: l,
		name: u,
		value: d,
		form: f,
		...n,
		tabIndex: -1,
		ref: g,
		style: {
			...n.style,
			...v,
			position: "absolute",
			pointerEvents: "none",
			opacity: 0,
			margin: 0,
			transform: "translateX(-100%)"
		}
	});
});
Ne.displayName = Me;
function Pe(e) {
	return typeof e == "function";
}
function Fe(e) {
	return e === "indeterminate";
}
function Ie(e) {
	return Fe(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
//#endregion
//#region node_modules/radix-ui/node_modules/@radix-ui/react-label/dist/index.mjs
var Le = "Label", Re = e.forwardRef((e, t) => /* @__PURE__ */ h(F.label, {
	...e,
	ref: t,
	onMouseDown: (t) => {
		t.target.closest("button, input, select, textarea") || (e.onMouseDown?.(t), !t.defaultPrevented && t.detail > 1 && t.preventDefault());
	}
}));
Re.displayName = Le;
var ze = Re;
//#endregion
//#region node_modules/radix-ui/node_modules/@radix-ui/react-slot/dist/index.mjs
/* @__NO_SIDE_EFFECTS__ */
function Be(t) {
	let n = /* @__PURE__ */ He(t), r = e.forwardRef((t, r) => {
		let { children: i, ...a } = t, o = e.Children.toArray(i), s = o.find(We);
		if (s) {
			let t = s.props.children, i = o.map((n) => n === s ? e.Children.count(t) > 1 ? e.Children.only(null) : e.isValidElement(t) ? t.props.children : null : n);
			return /* @__PURE__ */ h(n, {
				...a,
				ref: r,
				children: e.isValidElement(t) ? e.cloneElement(t, void 0, i) : null
			});
		}
		return /* @__PURE__ */ h(n, {
			...a,
			ref: r,
			children: i
		});
	});
	return r.displayName = `${t}.Slot`, r;
}
var Ve = /* @__PURE__ */ Be("Slot");
/* @__NO_SIDE_EFFECTS__ */
function He(t) {
	let n = e.forwardRef((t, n) => {
		let { children: r, ...i } = t;
		if (e.isValidElement(r)) {
			let t = Ke(r), a = Ge(i, r.props);
			return r.type !== e.Fragment && (a.ref = n ? re(n, t) : t), e.cloneElement(r, a);
		}
		return e.Children.count(r) > 1 ? e.Children.only(null) : null;
	});
	return n.displayName = `${t}.SlotClone`, n;
}
var Ue = Symbol("radix.slottable");
function We(t) {
	return e.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === Ue;
}
function Ge(e, t) {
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
function Ke(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
//#endregion
//#region node_modules/@radix-ui/react-switch/dist/index.mjs
var qe = "Switch", [Je, Ye] = se(qe), [Xe, Ze] = Je(qe), Qe = e.forwardRef((t, n) => {
	let { __scopeSwitch: r, name: i, checked: a, defaultChecked: o, required: s, disabled: c, value: l = "on", onCheckedChange: u, form: d, ...f } = t, [p, m] = e.useState(null), _ = ie(n, (e) => m(e)), v = e.useRef(!1), y = p ? d || !!p.closest("form") : !0, [b, x] = de({
		prop: a,
		defaultProp: o ?? !1,
		onChange: u,
		caller: qe
	});
	return /* @__PURE__ */ g(Xe, {
		scope: r,
		checked: b,
		disabled: c,
		children: [/* @__PURE__ */ h(F.button, {
			type: "button",
			role: "switch",
			"aria-checked": b,
			"aria-required": s,
			"data-state": rt(b),
			"data-disabled": c ? "" : void 0,
			disabled: c,
			value: l,
			...f,
			ref: _,
			onClick: I(t.onClick, (e) => {
				x((e) => !e), y && (v.current = e.isPropagationStopped(), v.current || e.stopPropagation());
			})
		}), y && /* @__PURE__ */ h(nt, {
			control: p,
			bubbles: !v.current,
			name: i,
			value: l,
			checked: b,
			required: s,
			disabled: c,
			form: d,
			style: { transform: "translateX(-100%)" }
		})]
	});
});
Qe.displayName = qe;
var $e = "SwitchThumb", et = e.forwardRef((e, t) => {
	let { __scopeSwitch: n, ...r } = e, i = Ze($e, n);
	return /* @__PURE__ */ h(F.span, {
		"data-state": rt(i.checked),
		"data-disabled": i.disabled ? "" : void 0,
		...r,
		ref: t
	});
});
et.displayName = $e;
var tt = "SwitchBubbleInput", nt = e.forwardRef(({ __scopeSwitch: t, control: n, checked: r, bubbles: i = !0, ...a }, o) => {
	let s = e.useRef(null), c = ie(s, o), l = ye(r), u = be(n);
	return e.useEffect(() => {
		let e = s.current;
		if (!e) return;
		let t = window.HTMLInputElement.prototype, n = Object.getOwnPropertyDescriptor(t, "checked").set;
		if (l !== r && n) {
			let t = new Event("click", { bubbles: i });
			n.call(e, r), e.dispatchEvent(t);
		}
	}, [
		l,
		r,
		i
	]), /* @__PURE__ */ h("input", {
		type: "checkbox",
		"aria-hidden": !0,
		defaultChecked: r,
		...a,
		tabIndex: -1,
		ref: c,
		style: {
			...a.style,
			...u,
			position: "absolute",
			pointerEvents: "none",
			opacity: 0,
			margin: 0
		}
	});
});
nt.displayName = tt;
function rt(e) {
	return e ? "checked" : "unchecked";
}
var it = Qe, at = et, ot = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, st = (e, t) => ({
	classGroupId: e,
	validator: t
}), ct = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), lt = "-", ut = [], dt = "arbitrary..", ft = (e) => {
	let t = ht(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return mt(e);
			let n = e.split(lt);
			return pt(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? ot(i, t) : t : i || ut;
			}
			return n[e] || ut;
		}
	};
}, pt = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = pt(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(lt) : e.slice(t).join(lt), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, mt = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? dt + r : void 0;
})(), ht = (e) => {
	let { theme: t, classGroups: n } = e;
	return gt(n, t);
}, gt = (e, t) => {
	let n = ct();
	for (let r in e) {
		let i = e[r];
		_t(i, n, r, t);
	}
	return n;
}, _t = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		vt(i, t, n, r);
	}
}, vt = (e, t, n, r) => {
	if (typeof e == "string") {
		yt(e, t, n);
		return;
	}
	if (typeof e == "function") {
		bt(e, t, n, r);
		return;
	}
	xt(e, t, n, r);
}, yt = (e, t, n) => {
	let r = e === "" ? t : St(t, e);
	r.classGroupId = n;
}, bt = (e, t, n, r) => {
	if (Ct(e)) {
		_t(e(r), t, n, r);
		return;
	}
	t.validators === null && (t.validators = []), t.validators.push(st(n, e));
}, xt = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		_t(o, St(t, a), n, r);
	}
}, St = (e, t) => {
	let n = e, r = t.split(lt), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = ct(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, Ct = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, wt = (e) => {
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
}, Tt = "!", Et = ":", Dt = [], Ot = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), kt = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === Et) {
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
		s.endsWith(Tt) ? (c = s.slice(0, -1), l = !0) : s.startsWith(Tt) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return Ot(t, l, c, u);
	};
	if (t) {
		let e = t + Et, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : Ot(Dt, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, At = (e) => {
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
}, jt = (e) => ({
	cache: wt(e.cacheSize),
	parseClassName: kt(e),
	sortModifiers: At(e),
	...ft(e)
}), Mt = /\s+/, Nt = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a } = t, o = [], s = e.trim().split(Mt), c = "";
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
		let g = u.length === 0 ? "" : u.length === 1 ? u[0] : a(u).join(":"), _ = d ? g + Tt : g, v = _ + h;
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
}, Pt = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = Ft(n)) && (i && (i += " "), i += r);
	return i;
}, Ft = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = Ft(e[r])) && (n && (n += " "), n += t);
	return n;
}, It = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = jt(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = Nt(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(Pt(...e));
}, Lt = [], L = (e) => {
	let t = (t) => t[e] || Lt;
	return t.isThemeGetter = !0, t;
}, Rt = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, zt = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Bt = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Vt = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Ht = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Ut = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Wt = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Gt = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Kt = (e) => Bt.test(e), R = (e) => !!e && !Number.isNaN(Number(e)), qt = (e) => !!e && Number.isInteger(Number(e)), Jt = (e) => e.endsWith("%") && R(e.slice(0, -1)), Yt = (e) => Vt.test(e), Xt = () => !0, Zt = (e) => Ht.test(e) && !Ut.test(e), Qt = () => !1, $t = (e) => Wt.test(e), en = (e) => Gt.test(e), tn = (e) => !z(e) && !B(e), nn = (e) => vn(e, Sn, Qt), z = (e) => Rt.test(e), rn = (e) => vn(e, Cn, Zt), an = (e) => vn(e, wn, R), on = (e) => vn(e, En, Xt), sn = (e) => vn(e, Tn, Qt), cn = (e) => vn(e, bn, Qt), ln = (e) => vn(e, xn, en), un = (e) => vn(e, Dn, $t), B = (e) => zt.test(e), dn = (e) => yn(e, Cn), fn = (e) => yn(e, Tn), pn = (e) => yn(e, bn), mn = (e) => yn(e, Sn), hn = (e) => yn(e, xn), gn = (e) => yn(e, Dn, !0), _n = (e) => yn(e, En, !0), vn = (e, t, n) => {
	let r = Rt.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, yn = (e, t, n = !1) => {
	let r = zt.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, bn = (e) => e === "position" || e === "percentage", xn = (e) => e === "image" || e === "url", Sn = (e) => e === "length" || e === "size" || e === "bg-size", Cn = (e) => e === "length", wn = (e) => e === "number", Tn = (e) => e === "family-name", En = (e) => e === "number" || e === "weight", Dn = (e) => e === "shadow", On = /* @__PURE__ */ It(() => {
	let e = L("color"), t = L("font"), n = L("text"), r = L("font-weight"), i = L("tracking"), a = L("leading"), o = L("breakpoint"), s = L("container"), c = L("spacing"), l = L("radius"), u = L("shadow"), d = L("inset-shadow"), f = L("text-shadow"), p = L("drop-shadow"), m = L("blur"), h = L("perspective"), g = L("aspect"), _ = L("ease"), v = L("animate"), y = () => [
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
		B,
		z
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
		B,
		z,
		c
	], T = () => [
		Kt,
		"full",
		"auto",
		...w()
	], E = () => [
		qt,
		"none",
		"subgrid",
		B,
		z
	], D = () => [
		"auto",
		{ span: [
			"full",
			qt,
			B,
			z
		] },
		qt,
		B,
		z
	], O = () => [
		qt,
		"auto",
		B,
		z
	], k = () => [
		"auto",
		"min",
		"max",
		"fr",
		B,
		z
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
	], te = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], A = () => ["auto", ...w()], ne = () => [
		Kt,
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
	], re = () => [
		Kt,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], ie = () => [
		Kt,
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
	], j = () => [
		e,
		B,
		z
	], ae = () => [
		...b(),
		pn,
		cn,
		{ position: [B, z] }
	], M = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], oe = () => [
		"auto",
		"cover",
		"contain",
		mn,
		nn,
		{ size: [B, z] }
	], N = () => [
		Jt,
		dn,
		rn
	], P = () => [
		"",
		"none",
		"full",
		l,
		B,
		z
	], F = () => [
		"",
		R,
		dn,
		rn
	], se = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], ce = () => [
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
	], I = () => [
		R,
		Jt,
		pn,
		cn
	], le = () => [
		"",
		"none",
		m,
		B,
		z
	], ue = () => [
		"none",
		R,
		B,
		z
	], de = () => [
		"none",
		R,
		B,
		z
	], fe = () => [
		R,
		B,
		z
	], pe = () => [
		Kt,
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
			blur: [Yt],
			breakpoint: [Yt],
			color: [Xt],
			container: [Yt],
			"drop-shadow": [Yt],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [tn],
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
			"inset-shadow": [Yt],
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
			radius: [Yt],
			shadow: [Yt],
			spacing: ["px", R],
			text: [Yt],
			"text-shadow": [Yt],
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
				Kt,
				z,
				B,
				g
			] }],
			container: ["container"],
			columns: [{ columns: [
				R,
				z,
				B,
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
				qt,
				"auto",
				B,
				z
			] }],
			basis: [{ basis: [
				Kt,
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
				R,
				Kt,
				"auto",
				"initial",
				"none",
				z
			] }],
			grow: [{ grow: [
				"",
				R,
				B,
				z
			] }],
			shrink: [{ shrink: [
				"",
				R,
				B,
				z
			] }],
			order: [{ order: [
				qt,
				"first",
				"last",
				"none",
				B,
				z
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
			"justify-items": [{ "justify-items": [...te(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...te()] }],
			"align-content": [{ content: ["normal", ...ee()] }],
			"align-items": [{ items: [...te(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...te(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": ee() }],
			"place-items": [{ "place-items": [...te(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...te()] }],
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
			m: [{ m: A() }],
			mx: [{ mx: A() }],
			my: [{ my: A() }],
			ms: [{ ms: A() }],
			me: [{ me: A() }],
			mbs: [{ mbs: A() }],
			mbe: [{ mbe: A() }],
			mt: [{ mt: A() }],
			mr: [{ mr: A() }],
			mb: [{ mb: A() }],
			ml: [{ ml: A() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: ne() }],
			"inline-size": [{ inline: ["auto", ...re()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...re()] }],
			"max-inline-size": [{ "max-inline": ["none", ...re()] }],
			"block-size": [{ block: ["auto", ...ie()] }],
			"min-block-size": [{ "min-block": ["auto", ...ie()] }],
			"max-block-size": [{ "max-block": ["none", ...ie()] }],
			w: [{ w: [
				s,
				"screen",
				...ne()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...ne()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...ne()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...ne()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...ne()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...ne()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				dn,
				rn
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				_n,
				on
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
				Jt,
				z
			] }],
			"font-family": [{ font: [
				fn,
				sn,
				t
			] }],
			"font-features": [{ "font-features": [z] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				B,
				z
			] }],
			"line-clamp": [{ "line-clamp": [
				R,
				"none",
				B,
				an
			] }],
			leading: [{ leading: [a, ...w()] }],
			"list-image": [{ "list-image": [
				"none",
				B,
				z
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				B,
				z
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: j() }],
			"text-color": [{ text: j() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...se(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				R,
				"from-font",
				"auto",
				B,
				rn
			] }],
			"text-decoration-color": [{ decoration: j() }],
			"underline-offset": [{ "underline-offset": [
				R,
				"auto",
				B,
				z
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
				B,
				z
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
				B,
				z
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
			"bg-position": [{ bg: ae() }],
			"bg-repeat": [{ bg: M() }],
			"bg-size": [{ bg: oe() }],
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
						qt,
						B,
						z
					],
					radial: [
						"",
						B,
						z
					],
					conic: [
						qt,
						B,
						z
					]
				},
				hn,
				ln
			] }],
			"bg-color": [{ bg: j() }],
			"gradient-from-pos": [{ from: N() }],
			"gradient-via-pos": [{ via: N() }],
			"gradient-to-pos": [{ to: N() }],
			"gradient-from": [{ from: j() }],
			"gradient-via": [{ via: j() }],
			"gradient-to": [{ to: j() }],
			rounded: [{ rounded: P() }],
			"rounded-s": [{ "rounded-s": P() }],
			"rounded-e": [{ "rounded-e": P() }],
			"rounded-t": [{ "rounded-t": P() }],
			"rounded-r": [{ "rounded-r": P() }],
			"rounded-b": [{ "rounded-b": P() }],
			"rounded-l": [{ "rounded-l": P() }],
			"rounded-ss": [{ "rounded-ss": P() }],
			"rounded-se": [{ "rounded-se": P() }],
			"rounded-ee": [{ "rounded-ee": P() }],
			"rounded-es": [{ "rounded-es": P() }],
			"rounded-tl": [{ "rounded-tl": P() }],
			"rounded-tr": [{ "rounded-tr": P() }],
			"rounded-br": [{ "rounded-br": P() }],
			"rounded-bl": [{ "rounded-bl": P() }],
			"border-w": [{ border: F() }],
			"border-w-x": [{ "border-x": F() }],
			"border-w-y": [{ "border-y": F() }],
			"border-w-s": [{ "border-s": F() }],
			"border-w-e": [{ "border-e": F() }],
			"border-w-bs": [{ "border-bs": F() }],
			"border-w-be": [{ "border-be": F() }],
			"border-w-t": [{ "border-t": F() }],
			"border-w-r": [{ "border-r": F() }],
			"border-w-b": [{ "border-b": F() }],
			"border-w-l": [{ "border-l": F() }],
			"divide-x": [{ "divide-x": F() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": F() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...se(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...se(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: j() }],
			"border-color-x": [{ "border-x": j() }],
			"border-color-y": [{ "border-y": j() }],
			"border-color-s": [{ "border-s": j() }],
			"border-color-e": [{ "border-e": j() }],
			"border-color-bs": [{ "border-bs": j() }],
			"border-color-be": [{ "border-be": j() }],
			"border-color-t": [{ "border-t": j() }],
			"border-color-r": [{ "border-r": j() }],
			"border-color-b": [{ "border-b": j() }],
			"border-color-l": [{ "border-l": j() }],
			"divide-color": [{ divide: j() }],
			"outline-style": [{ outline: [
				...se(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				R,
				B,
				z
			] }],
			"outline-w": [{ outline: [
				"",
				R,
				dn,
				rn
			] }],
			"outline-color": [{ outline: j() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				gn,
				un
			] }],
			"shadow-color": [{ shadow: j() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				gn,
				un
			] }],
			"inset-shadow-color": [{ "inset-shadow": j() }],
			"ring-w": [{ ring: F() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: j() }],
			"ring-offset-w": [{ "ring-offset": [R, rn] }],
			"ring-offset-color": [{ "ring-offset": j() }],
			"inset-ring-w": [{ "inset-ring": F() }],
			"inset-ring-color": [{ "inset-ring": j() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				gn,
				un
			] }],
			"text-shadow-color": [{ "text-shadow": j() }],
			opacity: [{ opacity: [
				R,
				B,
				z
			] }],
			"mix-blend": [{ "mix-blend": [
				...ce(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": ce() }],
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
			"mask-image-linear-pos": [{ "mask-linear": [R] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": I() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": I() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": j() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": j() }],
			"mask-image-t-from-pos": [{ "mask-t-from": I() }],
			"mask-image-t-to-pos": [{ "mask-t-to": I() }],
			"mask-image-t-from-color": [{ "mask-t-from": j() }],
			"mask-image-t-to-color": [{ "mask-t-to": j() }],
			"mask-image-r-from-pos": [{ "mask-r-from": I() }],
			"mask-image-r-to-pos": [{ "mask-r-to": I() }],
			"mask-image-r-from-color": [{ "mask-r-from": j() }],
			"mask-image-r-to-color": [{ "mask-r-to": j() }],
			"mask-image-b-from-pos": [{ "mask-b-from": I() }],
			"mask-image-b-to-pos": [{ "mask-b-to": I() }],
			"mask-image-b-from-color": [{ "mask-b-from": j() }],
			"mask-image-b-to-color": [{ "mask-b-to": j() }],
			"mask-image-l-from-pos": [{ "mask-l-from": I() }],
			"mask-image-l-to-pos": [{ "mask-l-to": I() }],
			"mask-image-l-from-color": [{ "mask-l-from": j() }],
			"mask-image-l-to-color": [{ "mask-l-to": j() }],
			"mask-image-x-from-pos": [{ "mask-x-from": I() }],
			"mask-image-x-to-pos": [{ "mask-x-to": I() }],
			"mask-image-x-from-color": [{ "mask-x-from": j() }],
			"mask-image-x-to-color": [{ "mask-x-to": j() }],
			"mask-image-y-from-pos": [{ "mask-y-from": I() }],
			"mask-image-y-to-pos": [{ "mask-y-to": I() }],
			"mask-image-y-from-color": [{ "mask-y-from": j() }],
			"mask-image-y-to-color": [{ "mask-y-to": j() }],
			"mask-image-radial": [{ "mask-radial": [B, z] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": I() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": I() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": j() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": j() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [R] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": I() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": I() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": j() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": j() }],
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
			"mask-position": [{ mask: ae() }],
			"mask-repeat": [{ mask: M() }],
			"mask-size": [{ mask: oe() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				B,
				z
			] }],
			filter: [{ filter: [
				"",
				"none",
				B,
				z
			] }],
			blur: [{ blur: le() }],
			brightness: [{ brightness: [
				R,
				B,
				z
			] }],
			contrast: [{ contrast: [
				R,
				B,
				z
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				gn,
				un
			] }],
			"drop-shadow-color": [{ "drop-shadow": j() }],
			grayscale: [{ grayscale: [
				"",
				R,
				B,
				z
			] }],
			"hue-rotate": [{ "hue-rotate": [
				R,
				B,
				z
			] }],
			invert: [{ invert: [
				"",
				R,
				B,
				z
			] }],
			saturate: [{ saturate: [
				R,
				B,
				z
			] }],
			sepia: [{ sepia: [
				"",
				R,
				B,
				z
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				B,
				z
			] }],
			"backdrop-blur": [{ "backdrop-blur": le() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				R,
				B,
				z
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				R,
				B,
				z
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				R,
				B,
				z
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				R,
				B,
				z
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				R,
				B,
				z
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				R,
				B,
				z
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				R,
				B,
				z
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				R,
				B,
				z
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
				B,
				z
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				R,
				"initial",
				B,
				z
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				B,
				z
			] }],
			delay: [{ delay: [
				R,
				B,
				z
			] }],
			animate: [{ animate: [
				"none",
				v,
				B,
				z
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				B,
				z
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: ue() }],
			"rotate-x": [{ "rotate-x": ue() }],
			"rotate-y": [{ "rotate-y": ue() }],
			"rotate-z": [{ "rotate-z": ue() }],
			scale: [{ scale: de() }],
			"scale-x": [{ "scale-x": de() }],
			"scale-y": [{ "scale-y": de() }],
			"scale-z": [{ "scale-z": de() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: fe() }],
			"skew-x": [{ "skew-x": fe() }],
			"skew-y": [{ "skew-y": fe() }],
			transform: [{ transform: [
				B,
				z,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: pe() }],
			"translate-x": [{ "translate-x": pe() }],
			"translate-y": [{ "translate-y": pe() }],
			"translate-z": [{ "translate-z": pe() }],
			"translate-none": ["translate-none"],
			accent: [{ accent: j() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: j() }],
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
				B,
				z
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
				B,
				z
			] }],
			fill: [{ fill: ["none", ...j()] }],
			"stroke-w": [{ stroke: [
				R,
				dn,
				rn,
				an
			] }],
			stroke: [{ stroke: ["none", ...j()] }],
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
function V(...e) {
	return On(k(e));
}
//#endregion
//#region src/components/ui/button.tsx
var kn = A("inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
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
function H({ className: e, variant: t = "default", size: n = "default", asChild: r = !1, ...i }) {
	return /* @__PURE__ */ h(r ? Ve : "button", {
		"data-slot": "button",
		"data-variant": t,
		"data-size": n,
		className: V(kn({
			variant: t,
			size: n,
			className: e
		})),
		...i
	});
}
//#endregion
//#region src/components/ui/card.tsx
var An = {
	default: "",
	stat: "wd-card-stat",
	hero: "wd-card-hero",
	glass: "wd-card-glass"
};
function U({ className: e, variant: t = "default", ...n }) {
	return /* @__PURE__ */ h("div", {
		"data-slot": "card",
		"data-variant": t,
		className: V("flex flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm", An[t], e),
		...n
	});
}
function W({ className: e, ...t }) {
	return /* @__PURE__ */ h("div", {
		"data-slot": "card-header",
		className: V("@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 text-start has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6", e),
		...t
	});
}
function G({ className: e, ...t }) {
	return /* @__PURE__ */ h("div", {
		"data-slot": "card-title",
		className: V("leading-none font-semibold", e),
		...t
	});
}
function K({ className: e, ...t }) {
	return /* @__PURE__ */ h("div", {
		"data-slot": "card-content",
		className: V("px-6 text-start", e),
		...t
	});
}
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
var jn = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), Mn = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Nn = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()), Pn = (e) => {
	let t = Nn(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, Fn = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
}, In = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, Ln = t({}), Rn = () => i(Ln), zn = r(({ color: e, size: t, strokeWidth: r, absoluteStrokeWidth: i, className: a = "", children: o, iconNode: s, ...c }, l) => {
	let { size: u = 24, strokeWidth: d = 2, absoluteStrokeWidth: f = !1, color: p = "currentColor", className: m = "" } = Rn() ?? {}, h = i ?? f ? Number(r ?? d) * 24 / Number(t ?? u) : r ?? d;
	return n("svg", {
		ref: l,
		...Fn,
		width: t ?? u ?? Fn.width,
		height: t ?? u ?? Fn.height,
		stroke: e ?? p,
		strokeWidth: h,
		className: jn("lucide", m, a),
		...!o && !In(c) && { "aria-hidden": "true" },
		...c
	}, [...s.map(([e, t]) => n(e, t)), ...Array.isArray(o) ? o : [o]]);
}), Bn = ((e, t) => {
	let i = r(({ className: r, ...i }, a) => n(zn, {
		ref: a,
		iconNode: t,
		className: jn(`lucide-${Mn(Pn(e))}`, `lucide-${e}`, r),
		...i
	}));
	return i.displayName = Pn(e), i;
})("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]);
//#endregion
//#region src/components/ui/checkbox.tsx
function Vn({ className: e, ...t }) {
	return /* @__PURE__ */ h(ke, {
		"data-slot": "checkbox",
		className: V("peer size-4 shrink-0 rounded-[4px] border border-input shadow-xs transition-shadow outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:bg-input/30 dark:aria-invalid:ring-destructive/40 dark:data-[state=checked]:bg-primary", e),
		...t,
		children: /* @__PURE__ */ h(je, {
			"data-slot": "checkbox-indicator",
			className: "grid place-content-center text-current transition-none",
			children: /* @__PURE__ */ h(Bn, { className: "size-3.5" })
		})
	});
}
//#endregion
//#region src/components/ui/input.tsx
function q({ className: e, type: t, ...n }) {
	return /* @__PURE__ */ h("input", {
		type: t,
		"data-slot": "input",
		className: V("h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base text-start shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30", "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50", "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40", e),
		...n
	});
}
//#endregion
//#region src/lib/queryClient.ts
var Hn = null;
function Un() {
	return Hn;
}
//#endregion
//#region src/lib/authLost.ts
var Wn = ["auth", "session"], Gn = new Set([
	"rest_cookie_invalid_nonce",
	"rest_not_logged_in",
	"invalid_nonce",
	"ajax_referer_failed",
	"-1"
]);
function Kn(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	if (t.status === 401) return !0;
	let n = typeof t.code == "string" ? t.code : "";
	if (Gn.has(n)) return !0;
	let r = typeof t.message == "string" ? t.message.toLowerCase() : "";
	return !!(r.includes("cookie nonce is invalid") || r.includes("rest_cookie_invalid_nonce") || t.status === 403 && (n === "-1" || r === "-1" || r.includes("are you sure you want to do this")));
}
function qn(e) {
	let t = e ?? Un();
	t && t.setQueryData(Wn, { logged_in: !1 });
}
var Jn = new Set([
	"rest_cookie_invalid_nonce",
	"invalid_nonce",
	"ajax_referer_failed",
	"-1"
]);
function Yn(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	if (t.status === 401) return !1;
	let n = typeof t.code == "string" ? t.code : "";
	if (Jn.has(n)) return !0;
	let r = typeof t.message == "string" ? t.message.toLowerCase() : "";
	return r.includes("cookie nonce is invalid") || r.includes("rest_cookie_invalid_nonce") || r === "invalid nonce";
}
function Xn(e) {
	Yn(e) || Kn(e) && qn();
}
//#endregion
//#region src/lib/safeUrl.ts
function Zn(e) {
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
function Qn() {
	return window.webinoDashboard;
}
var $n = 3e4;
function er(e) {
	try {
		return new URL(e, window.location.origin).origin === window.location.origin;
	} catch {
		return !1;
	}
}
function tr(e) {
	let t = Qn();
	if (!e.startsWith("http")) return t.restUrl + e.replace(/^\//, "");
	if (er(e) || Zn(e)) return e;
	throw new gr("Request blocked: URL not allowed", {
		code: "forbidden_url",
		status: 0
	});
}
function nr(e, t) {
	let n = new AbortController(), r = window.setTimeout(() => n.abort(), t), i = e.signal;
	return i && (i.aborted ? n.abort(i.reason) : i.addEventListener("abort", () => n.abort(i.reason), { once: !0 })), {
		signal: n.signal,
		clear: () => window.clearTimeout(r)
	};
}
function rr(e) {
	let t = e.replace(/^\//, "").split("?")[0];
	return t === "bootstrap" ? "webino_dashboard_bootstrap" : t === "auth/session" ? "webino_dashboard_auth_session" : t === "dashboard/overview" ? "webino_dashboard_overview" : t === "dashboard/sms-panel" ? "webino_dashboard_sms_panel" : t === "license/remote-check" ? "webino_dashboard_license_remote_check" : t === "license/diagnostics" ? "webino_dashboard_license_diagnostics" : t === "license/remote-activate" ? "webino_dashboard_license_remote_activate" : t === "digikala/keys/generate" ? "webino_dashboard_digikala_keys_generate" : t === "digikala/keys" ? "webino_dashboard_digikala_keys" : t === "digikala/token/issue" ? "webino_dashboard_digikala_token_issue" : t === "digikala/auth/status" ? "webino_dashboard_digikala_auth_status" : t === "digikala/settings" ? "webino_dashboard_digikala_settings" : t === "digikala/products/mapped" ? "webino_dashboard_digikala_products_mapped" : t === "digikala/webhook/subscribe" ? "webino_dashboard_digikala_webhook_subscribe" : /^digikala\/products\/\d+\/map$/.test(t) ? "webino_dashboard_digikala_product_map" : /^digikala\/products\/\d+\/sync$/.test(t) ? "webino_dashboard_digikala_product_sync" : /^digikala\/products\/\d+\/maps$/.test(t) ? "webino_dashboard_digikala_product_maps" : /^digikala\/orders\/\d+\/cancel$/.test(t) ? "webino_dashboard_digikala_order_cancel" : /^digikala\/orders\/\d+\/sbs-status$/.test(t) ? "webino_dashboard_digikala_order_sbs" : t === "basalam/oauth/start" ? "webino_dashboard_basalam_oauth_start" : t === "basalam/oauth/complete" ? "webino_dashboard_basalam_oauth_complete" : t === "shop/products/lookup" || t.startsWith("shop/products") || t.startsWith("shop/reports") || t.startsWith("shop/product-categories") || t === "comments" || t.startsWith("comments/") ? "webino_dashboard_shop_rest" : (t.startsWith("bots/bale/") || t.startsWith("bots/telegram/") || t.startsWith("bots/parity/")) && !/^bots\/(bale|telegram)\/(webhook|health)(\/|$)/.test(t) ? "webino_dashboard_bots_rest" : /^(payments|torobpay|snapppay|digipay|zarinpal|bale-pay|wallet|c2c)(\/|$)/.test(t) ? "webino_dashboard_payments_rest" : t.startsWith("analytics/") && t !== "analytics/hit" ? "webino_dashboard_analytics_rest" : null;
}
function ir(e, t) {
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
function ar(e, t) {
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
async function or(e, t, n = {}) {
	let r = rr(e), i = Qn();
	if (!r || !i.ajaxUrl) throw new gr("AJAX fallback unavailable", {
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
	let { signal: l, clear: u } = nr({}, t);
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
			let n = ar(t, e.status);
			throw new gr(n.message, {
				code: n.code,
				status: e.status
			});
		}
		if (!n.success) {
			let t = new gr(typeof n.data?.message == "string" && n.data.message || n.message || "Request failed", {
				code: typeof n.data?.code == "string" && n.data.code || "ajax_fallback_failed",
				status: e.status
			});
			throw Xn(t), t;
		}
		return n.data;
	} catch (e) {
		throw e instanceof gr ? (Xn(e), e) : e instanceof DOMException && e.name === "AbortError" ? new gr("Request timed out", {
			code: "request_timeout",
			status: 0
		}) : e instanceof TypeError ? new gr("Network unavailable", {
			code: "network_offline",
			status: 0
		}) : e;
	} finally {
		u();
	}
}
var sr = null;
function cr(e) {
	let t = Qn();
	t && typeof e == "string" && e.length > 0 && (t.nonce = e);
}
function lr() {
	if (sr) return sr;
	let e = Qn();
	if (!e?.ajaxUrl) return Promise.resolve(!1);
	let t = new URLSearchParams();
	return t.set("action", "webino_dashboard_auth_session"), sr = fetch(e.ajaxUrl, {
		method: "POST",
		credentials: "same-origin",
		headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" },
		body: t
	}).then((e) => e.json()).then((e) => {
		let t = !!(e?.success && e.data?.logged_in);
		return t && cr(e.data?.nonce), t && typeof e.data?.nonce == "string" && e.data.nonce.length > 0;
	}).catch(() => !1).finally(() => {
		window.setTimeout(() => {
			sr = null;
		}, 0);
	}), sr;
}
async function J(e, t = {}, n = $n) {
	try {
		return await ur(e, t, n);
	} catch (r) {
		if (!Yn(r)) throw r;
		if (!await lr()) throw qn(), r;
		let i = { ...t.headers };
		for (let e of Object.keys(i)) e.toLowerCase() === "x-wp-nonce" && delete i[e];
		return ur(e, {
			...t,
			headers: i
		}, n);
	}
}
async function ur(e, t = {}, n = $n) {
	if (rr(e) && Qn().ajaxUrl) return or(e, n, t);
	let r = tr(e), i = Qn(), a = { ...t.headers }, o = Object.keys(a).some((e) => e.toLowerCase() === "x-wp-nonce");
	i.nonce && !o && (a["X-WP-Nonce"] = i.nonce), !Object.keys(a).some((e) => e.toLowerCase() === "content-type") && typeof t.body == "string" && t.body.length > 0 && (a["Content-Type"] = "application/json");
	let { signal: s, clear: c } = nr(t, n);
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
			let t = ir(n, e.status);
			throw new gr(t.message, {
				code: t.code,
				status: e.status
			});
		}
		if (!e.ok) {
			let t = i, n = new gr(typeof t.message == "string" ? t.message : typeof t.error == "string" ? t.error : t.code || e.statusText, {
				code: t.code,
				status: e.status
			});
			throw Xn(n), n;
		}
		return i;
	} catch (e) {
		throw e instanceof gr ? (Xn(e), e) : e instanceof DOMException && e.name === "AbortError" ? new gr("Request timed out", {
			code: "request_timeout",
			status: 0
		}) : e instanceof TypeError ? new gr("Network unavailable", {
			code: "network_offline",
			status: 0
		}) : e;
	} finally {
		c();
	}
}
//#endregion
//#region src/lib/marketplace-api.ts
function dr(e) {
	return `marketplace.installStep.${e}`;
}
//#endregion
//#region \0@oxc-project+runtime@0.127.0/helpers/typeof.js
function fr(e) {
	"@babel/helpers - typeof";
	return fr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, fr(e);
}
//#endregion
//#region \0@oxc-project+runtime@0.127.0/helpers/toPrimitive.js
function pr(e, t) {
	if (fr(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (fr(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
//#endregion
//#region \0@oxc-project+runtime@0.127.0/helpers/toPropertyKey.js
function mr(e) {
	var t = pr(e, "string");
	return fr(t) == "symbol" ? t : t + "";
}
//#endregion
//#region \0@oxc-project+runtime@0.127.0/helpers/defineProperty.js
function hr(e, t, n) {
	return (t = mr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
//#endregion
//#region src/lib/apiError.ts
var gr = class extends Error {
	constructor(e, t) {
		super(e), hr(this, "code", void 0), hr(this, "status", void 0), this.name = "ApiError", this.code = t.code, this.status = t.status;
	}
}, _r = {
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
function vr(e) {
	let t = e.toLowerCase();
	return t.includes("curl error 28") || t.includes("timed out") || t.includes("did not respond in time") || t.includes("زمان") && t.includes("پاسخ");
}
function yr(e) {
	let t = e.toLowerCase();
	return t.includes("curl error 52") || t.includes("empty reply") || t.includes("closed the connection without a response") || t.includes("پاسخ") && t.includes("خالی");
}
function br(e, t) {
	return t.stuckWorker ? e("marketplace.installWorkerStuck") : t.step && t.code === "install_timeout" ? e("marketplace.installTimedOut", { step: e(dr(t.step), { defaultValue: t.step }) }) : e("marketplace.installTimedOutGeneric");
}
function xr(e, t) {
	let n = t;
	if (n?.code === "install_timeout" || n?.step && n?.message?.includes("timed out")) return br(e, n);
	if (t instanceof gr && t.code) {
		let n = _r[t.code];
		if (n === "marketplace.installFailedGeneric") {
			let n = t.message?.trim();
			return n ? e("marketplace.installFailed", { message: n }) : e("marketplace.installFailedGeneric");
		}
		if (n) return e(n);
	}
	if (t && typeof t == "object" && "code" in t) {
		let n = _r[String(t.code)];
		if (n) return e(n);
	}
	if (t instanceof Error && t.message) {
		let n = t.message.trim();
		return vr(n) ? e("errors.api.requestTimeout") : yr(n) ? e("errors.api.emptyReply") : /^(invalid|forbidden|not found)$/i.test(n) ? e("errors.api.generic") : n && !/^(ok|error|internal server error|bad gateway|service unavailable)$/i.test(n) ? n : e("errors.api.unknown");
	}
	return e("errors.api.generic");
}
function Y(e, t) {
	p.error(xr(e, t));
}
//#endregion
//#region src/hooks/useQueryErrorToast.ts
function X(e) {
	let { t } = l(), n = s(!1);
	a(() => {
		e.isError && e.error ? n.current || (n.current = !0, p.error(xr(t, e.error))) : n.current = !1;
	}, [
		e.isError,
		e.error,
		e.fetchStatus,
		t
	]);
}
//#endregion
//#region src/lib/categoryTree.ts
function Sr(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = n.parent || 0, r = t.get(e) ?? [];
		r.push(n), t.set(e, r);
	}
	for (let e of t.values()) e.sort((e, t) => e.name.localeCompare(t.name, void 0, { sensitivity: "base" }));
	let n = [];
	function r(e, i) {
		for (let a of t.get(e) ?? []) n.push({
			node: a,
			depth: i
		}), r(a.id, i + 1);
	}
	return r(0, 0), n;
}
//#endregion
//#region ../Modules/ai-content-module/client/lib/attribute-status.ts
function Cr(e, t, n, r) {
	switch (e) {
		case "mapped": return t;
		case "unmapped": return !t;
		case "untouched": return !t && !n;
		case "draft": return n;
		case "selected": return r;
		case "unselected": return !r;
		default: return !0;
	}
}
//#endregion
//#region ../Modules/ai-content-module/client/lib/ai-content-api.ts
function wr() {
	return J("ai-content/overview");
}
function Tr() {
	return J("ai-content/settings");
}
function Er(e) {
	return J("ai-content/settings", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(e)
	});
}
function Dr(e) {
	let t = !!e && Object.keys(e).length > 0;
	return J("ai-content/cost-estimate", {
		method: t ? "POST" : "GET",
		headers: t ? { "Content-Type": "application/json" } : void 0,
		body: t ? JSON.stringify(e) : void 0
	});
}
function Or(e = !1) {
	let t = new URLSearchParams();
	return e && t.set("refresh", "1"), J(`ai-content/gapgpt/models${t.toString() ? `?${t.toString()}` : ""}`);
}
function kr(e) {
	let t = new URLSearchParams();
	e?.status && t.set("status", e.status), e?.limit && t.set("limit", String(e.limit));
	let n = t.toString();
	return J(`ai-content/jobs${n ? `?${n}` : ""}`);
}
function Ar(e) {
	return J(`ai-content/jobs/${e}/retry`, { method: "POST" });
}
function jr(e = 1) {
	return J("ai-content/jobs/run-due", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ limit: e })
	}, 3e4);
}
function Mr(e) {
	return J(`ai-content/jobs/${e}/cancel`, { method: "POST" });
}
function Nr() {
	return J("ai-content/jobs/cancel-pending", { method: "POST" });
}
function Pr() {
	return J("ai-content/queue");
}
function Fr(e) {
	return J("ai-content/queue", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ paused: e })
	});
}
function Ir(e) {
	return J("ai-content/generate", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(e)
	});
}
function Lr() {
	return J("ai-content/design-memory");
}
function Rr(e) {
	return J("ai-content/design-memory", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(e)
	});
}
function zr() {
	return J("ai-content/design-memory/extract", { method: "POST" });
}
function Br() {
	return J("ai-content/design-memory/reset", { method: "POST" });
}
function Vr(e = 1, t = "") {
	let n = new URLSearchParams({
		page: String(e),
		per_page: "50"
	});
	return t && n.set("search", t), J(`ai-content/pages?${n.toString()}`);
}
function Hr(e = 50, t = {}) {
	let n = new URLSearchParams({
		limit: String(e),
		cursor: String(t.cursor ?? 0)
	});
	return t.category && n.set("category", String(t.category)), t.brand && n.set("brand", String(t.brand)), t.stock && n.set("stock", t.stock), t.search && n.set("search", t.search), J(`ai-content/products/incomplete?${n.toString()}`);
}
function Ur(e, t) {
	return J("ai-content/products/fill-batch", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			...e ? { ids: e } : {},
			...t ? { fields: t } : {}
		})
	});
}
function Wr(e, t) {
	let n = new URLSearchParams();
	e && n.set("from", e), t && n.set("to", t);
	let r = n.toString();
	return J(`ai-content/calendar${r ? `?${r}` : ""}`);
}
function Gr(e) {
	return J("ai-content/calendar", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(e)
	});
}
function Kr(e) {
	return J("ai-content/calendar/bulk", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(e)
	});
}
function qr(e) {
	return J(`ai-content/calendar/${e}`, { method: "DELETE" });
}
function Jr() {
	return J("ai-content/calendar/run-due", { method: "POST" });
}
function Yr() {
	return J("ai-content/attribute-templates");
}
function Xr(e) {
	return J(`ai-content/attribute-templates/${e}/suggest`, { method: "POST" });
}
function Zr(e) {
	return J("ai-content/attribute-templates/draft-status", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ category_ids: e })
	});
}
function Qr(e) {
	return J(`ai-content/attribute-templates/${e}/draft`);
}
function $r(e, t) {
	return J("ai-content/attribute-templates", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			product_cat_id: e,
			draft: t
		})
	});
}
function ei(e, t) {
	return J("ai-content/attribute-templates", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			product_cat_id: e,
			attribute_ids: t
		})
	});
}
function ti(e) {
	return J(`ai-content/attribute-templates/${e}`, { method: "DELETE" });
}
function ni(e) {
	return J("ai-content/suggest-categories", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ kind: e })
	});
}
function ri(e) {
	return J(`ai-content/suggest-categories/${e}`);
}
function ii(e) {
	return J(`ai-content/suggest-categories/${e}/apply`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({})
	});
}
function ai(e, t, n) {
	return J("ai-content/terms/fill-batch", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			taxonomy: e,
			ids: t,
			fields: n
		})
	});
}
function oi(e, t = "pending", n = 100) {
	return J(`ai-content/proposals/${e}?status=${encodeURIComponent(t)}&limit=${n}`);
}
function si(e, t) {
	return J(`ai-content/proposals/${e}/enqueue`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(t ? { ids: t } : {})
	});
}
function ci(e, t) {
	return J(`ai-content/proposals/${e}/apply`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(t ?? {})
	});
}
function li(e = 500) {
	return J("ai-content/proposals/catalog/apply-all", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ limit: e })
	});
}
function ui(e) {
	return J(`ai-content/proposals/${e}/skip`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: "{}"
	});
}
function di(e, t) {
	return J(`ai-content/proposals/${e}/product/${t}/requeue`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: "{}"
	});
}
function fi(e = "all") {
	return J(`ai-content/blog-topics?status=${encodeURIComponent(e)}`);
}
function pi(e = 8) {
	return J("ai-content/blog-topics/suggest", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ count: e })
	});
}
function mi(e, t) {
	return J(`ai-content/blog-topics/${encodeURIComponent(e)}/approve`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(t ?? {})
	});
}
function hi(e, t) {
	return J("ai-content/blog-topics/approve", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			ids: e,
			edits: t ?? {}
		})
	});
}
function gi(e) {
	return J(`ai-content/blog-topics/${encodeURIComponent(e)}/skip`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: "{}"
	});
}
function _i(e, t) {
	return J(`ai-content/blog-image/${e}`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(t ?? {})
	});
}
//#endregion
//#region ../Modules/ai-content-module/client/pages/AiAttributesPage.tsx
function vi() {
	let { t: e } = l(), t = f(), [n, r] = c(0), [i, _] = c(""), [v, y] = c("all"), [b, x] = c(null), [S, C] = c([]), [w, T] = c([]), [E, D] = c(!1), [O, k] = c(""), [ee, te] = c({}), [A, ne] = c([]), [re, ie] = c([]), j = s(0), ae = d({
		queryKey: ["product-categories", "ai-attr"],
		queryFn: () => J("shop/product-categories?sort=name_asc&per_page=500")
	});
	X(ae);
	let M = d({
		queryKey: ["ai-content", "attr-templates"],
		queryFn: Yr
	});
	X(M);
	let oe = d({
		queryKey: [
			"ai-content",
			"attr-draft",
			n
		],
		queryFn: () => Qr(n),
		enabled: n > 0
	});
	X(oe);
	let N = ae.data?.items ?? [], P = d({
		queryKey: [
			"ai-content",
			"attr-draft-status",
			N.map((e) => e.id)
		],
		queryFn: async () => {
			let e = [];
			for (let t = 0; t < N.length; t += 100) {
				let n = await Zr(N.slice(t, t + 100).map((e) => e.id));
				e.push(...n.ready_ids);
			}
			return e;
		},
		enabled: !ae.isLoading && !ae.isError
	});
	X(P);
	let F = d({
		queryKey: [
			"ai-content",
			"attribute-batch-jobs",
			ee
		],
		queryFn: async () => {
			let e = Object.entries(ee), t = [];
			for (let n = 0; n < e.length; n += 5) t.push(...await Promise.all(e.slice(n, n + 5).map(async ([e, t]) => ({
				catId: Number(e),
				job: await J(`ai-content/jobs/${t}`)
			}))));
			return t;
		},
		enabled: Object.keys(ee).length > 0,
		refetchInterval: (e) => e.state.data?.some(({ job: e }) => [
			"pending",
			"running",
			"processing"
		].includes(e.status)) ? 5e3 : !1
	});
	a(() => {
		F.data?.some(({ job: e }) => e.status === "done") && (t.invalidateQueries({ queryKey: ["ai-content", "attr-draft-status"] }), F.data.some(({ catId: e, job: t }) => e === n && t.status === "done") && t.invalidateQueries({ queryKey: [
			"ai-content",
			"attr-draft",
			n
		] }));
	}, [
		F.data,
		n,
		t
	]);
	let se = async (t, n) => {
		let r = 0, i = 0, a = [];
		ie([]);
		for (let o = 0; o < t.length; o += 5) {
			let s = t.slice(o, o + 5), c = await Promise.allSettled(s.map(n));
			r += c.length, i += c.filter((e) => e.status === "rejected").length, c.forEach((e, t) => {
				e.status === "rejected" && a.push(s[t]);
			}), ie([...a]), k(e("aiContent.attrBatchProgress", {
				done: r,
				total: t.length,
				failed: i
			}));
		}
		return i;
	}, ce = async () => {
		D(!0), k(""), ne((e) => e.filter((e) => !w.includes(e))), te((e) => Object.fromEntries(Object.entries(e).filter(([e]) => !w.includes(Number(e)))));
		try {
			let t = await se(w, async (e) => {
				try {
					let t = await Xr(e);
					te((n) => ({
						...n,
						[e]: t.job_id
					}));
				} catch (t) {
					throw ne((t) => [...t, e]), t;
				}
			});
			t ? p.error(e("aiContent.attrBatchErrors", { count: t })) : p.success(e("aiContent.jobQueued"));
		} finally {
			D(!1);
		}
	}, I = async () => {
		D(!0), k("");
		try {
			let r = await se(w, async (e) => {
				if (A.includes(e)) throw Error("queue failed");
				let t = F.data?.find((t) => t.catId === e)?.job;
				if (ee[e] && t?.status !== "done") throw Error("job incomplete");
				let r = e === n && b ? { attributes: b } : (await Qr(e)).draft;
				if (!r?.attributes?.length) throw Error("empty draft");
				await $r(e, r);
			});
			r ? p.error(e("aiContent.attrBatchErrors", { count: r })) : p.success(e("common.saved")), r || x(null), t.invalidateQueries({ queryKey: ["ai-content"] });
		} finally {
			D(!1);
		}
	}, le = o(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t of M.data?.items ?? []) e.set(t.product_cat_id, (t.labels ?? []).map((e) => e.label));
		return e;
	}, [M.data]), ue = o(() => new Set(P.data ?? []), [P.data]), de = o(() => {
		let e = Sr(N.map((e) => ({
			id: e.id,
			name: e.name,
			slug: e.slug ?? "",
			parent: e.parent ?? 0,
			description: "",
			count: 0,
			url: ""
		}))), t = i.trim().toLowerCase();
		return e.filter(({ node: e }) => t && !e.name.toLowerCase().includes(t) ? !1 : Cr(v, le.has(e.id), ue.has(e.id), w.includes(e.id)));
	}, [
		N,
		i,
		v,
		le,
		ue,
		w
	]), fe = o(() => {
		let e = /* @__PURE__ */ new Map(), t = (M.data?.items ?? []).find((e) => e.product_cat_id === n);
		for (let n of t?.labels ?? []) {
			let t = n.attribute_id ?? 0;
			t > 0 && e.set(t, n);
		}
		for (let t of oe.data?.discovered ?? []) {
			let n = t.attribute_id ?? 0;
			n > 0 && !e.has(n) && e.set(n, t);
		}
		for (let t of oe.data?.template?.labels ?? []) {
			let n = t.attribute_id ?? 0;
			n > 0 && !e.has(n) && e.set(n, t);
		}
		return [...e.values()];
	}, [
		n,
		M.data,
		oe.data
	]);
	a(() => {
		if (!n || j.current === n) return;
		let e = oe.data?.template?.attribute_ids ?? [];
		if (e.length) {
			C(e), j.current = n;
			return;
		}
		let t = (M.data?.items ?? []).find((e) => e.product_cat_id === n);
		if (t?.attribute_ids?.length) {
			C(t.attribute_ids), j.current = n;
			return;
		}
		oe.isFetching || (C((oe.data?.discovered ?? []).map((e) => e.attribute_id ?? 0).filter((e) => e > 0)), j.current = n);
	}, [
		n,
		oe.data,
		oe.isFetching,
		M.data
	]);
	let pe = u({
		mutationFn: () => Xr(n),
		onSuccess: (t) => {
			p.success(e("aiContent.jobQueued")), te((e) => ({
				...e,
				[n]: t.job_id
			}));
		},
		onError: (t) => Y(e, t)
	}), me = u({
		mutationFn: () => ei(n, S),
		onSuccess: () => {
			p.success(e("common.saved")), t.invalidateQueries({ queryKey: ["ai-content"] });
		},
		onError: (t) => Y(e, t)
	}), he = oe.data?.draft?.attributes ?? [], ge = b ?? he, _e = u({
		mutationFn: () => $r(n, { attributes: ge }),
		onSuccess: () => {
			p.success(e("common.saved")), x(null), t.invalidateQueries({ queryKey: ["ai-content"] });
		},
		onError: (t) => Y(e, t)
	}), ve = u({
		mutationFn: (e) => ti(e),
		onSuccess: () => {
			p.success(e("common.deleted")), t.invalidateQueries({ queryKey: ["ai-content"] });
		},
		onError: (t) => Y(e, t)
	}), ye = (e, t) => {
		C((n) => t ? n.includes(e) ? n : [...n, e] : n.filter((t) => t !== e));
	}, be = (e) => {
		r(e), j.current = 0, x(null), C((M.data?.items ?? []).find((t) => t.product_cat_id === e)?.attribute_ids ?? []);
	};
	return /* @__PURE__ */ g("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h("h1", {
				className: "text-xl font-semibold tracking-tight",
				children: e("aiContent.attributesTitle")
			}), /* @__PURE__ */ h("p", {
				className: "text-muted-foreground mt-1 text-sm",
				children: e("aiContent.attrPageLead")
			})] }),
			/* @__PURE__ */ g("div", {
				className: "grid gap-4 lg:grid-cols-[minmax(16rem,22rem)_1fr]",
				children: [/* @__PURE__ */ g(U, { children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.attrPickCategory") }) }), /* @__PURE__ */ g(K, {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ h(q, {
							value: i,
							onChange: (e) => _(e.target.value),
							placeholder: e("products.editor.taxonomySearch"),
							className: "h-8 text-sm"
						}),
						/* @__PURE__ */ g("select", {
							className: "border-input bg-background h-9 w-full rounded-md border px-2 text-sm",
							value: v,
							onChange: (e) => y(e.target.value),
							"aria-label": e("aiContent.attrFilterLabel"),
							children: [
								/* @__PURE__ */ h("option", {
									value: "all",
									children: e("aiContent.attrFilterAll")
								}),
								/* @__PURE__ */ h("option", {
									value: "untouched",
									disabled: P.isLoading || P.isError || M.isLoading || M.isError,
									children: e("aiContent.attrFilterUntouched")
								}),
								/* @__PURE__ */ h("option", {
									value: "unmapped",
									children: e("aiContent.attrFilterUnmapped")
								}),
								/* @__PURE__ */ h("option", {
									value: "mapped",
									children: e("aiContent.attrFilterMapped")
								}),
								/* @__PURE__ */ h("option", {
									value: "draft",
									children: e("aiContent.attrFilterDraft")
								}),
								/* @__PURE__ */ h("option", {
									value: "selected",
									children: e("aiContent.attrFilterSelected")
								}),
								/* @__PURE__ */ h("option", {
									value: "unselected",
									children: e("aiContent.attrFilterUnselected")
								})
							]
						}),
						/* @__PURE__ */ h("div", {
							className: "text-muted-foreground text-xs",
							children: e("aiContent.attrCounts", {
								total: N.length,
								mapped: le.size,
								draft: ue.size
							})
						}),
						/* @__PURE__ */ g("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ h(H, {
									size: "sm",
									variant: "outline",
									disabled: E || !N.length,
									onClick: () => T(N.map((e) => e.id)),
									children: e("aiContent.attrSelectAll")
								}),
								/* @__PURE__ */ h(H, {
									size: "sm",
									variant: "outline",
									disabled: E || M.isLoading || M.isError || P.isLoading || P.isError || !N.length,
									onClick: () => T(N.filter((e) => !le.has(e.id) && !ue.has(e.id)).map((e) => e.id)),
									children: e("aiContent.attrSelectUntouched")
								}),
								/* @__PURE__ */ h(H, {
									size: "sm",
									variant: "outline",
									disabled: E || M.isLoading || M.isError || !N.length,
									onClick: () => T(N.filter((e) => !le.has(e.id)).map((e) => e.id)),
									children: e("aiContent.attrSelectUnmapped")
								}),
								/* @__PURE__ */ h(H, {
									size: "sm",
									variant: "outline",
									disabled: E || M.isLoading || M.isError || !N.length,
									onClick: () => T(N.filter((e) => le.has(e.id)).map((e) => e.id)),
									children: e("aiContent.attrSelectMapped")
								}),
								/* @__PURE__ */ h(H, {
									size: "sm",
									variant: "outline",
									disabled: E || P.isLoading || P.isError || !ue.size,
									onClick: () => T(N.filter((e) => ue.has(e.id)).map((e) => e.id)),
									children: e("aiContent.attrSelectDraft")
								}),
								/* @__PURE__ */ h(H, {
									size: "sm",
									variant: "ghost",
									disabled: E || !w.length,
									onClick: () => T([]),
									children: e("aiContent.attrClearSelection")
								})
							]
						}),
						/* @__PURE__ */ g("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ h(H, {
								size: "sm",
								variant: "outline",
								disabled: E || !de.length,
								onClick: () => {
									let e = de.map(({ node: e }) => e.id);
									T((t) => e.every((e) => t.includes(e)) ? t.filter((t) => !e.includes(t)) : Array.from(new Set([...t, ...e])));
								},
								children: e("aiContent.attrSelectVisible")
							}), /* @__PURE__ */ h("span", {
								className: "text-muted-foreground text-xs",
								children: e("aiContent.attrSelectedCount", { count: w.length })
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ h(H, {
								size: "sm",
								disabled: E || !w.length,
								onClick: () => void ce(),
								children: e("aiContent.attrSuggestSelected")
							}), /* @__PURE__ */ h(H, {
								size: "sm",
								variant: "outline",
								disabled: E || !w.length || Object.keys(ee).length > 0 && (!F.data || F.isError || F.data.some(({ job: e }) => [
									"pending",
									"running",
									"processing"
								].includes(e.status))),
								onClick: () => void I(),
								children: e("aiContent.attrConfirmSelected")
							})]
						}),
						O ? /* @__PURE__ */ h("p", {
							role: "status",
							className: "text-muted-foreground text-xs",
							children: O
						}) : null,
						re.length ? /* @__PURE__ */ h("p", {
							className: "text-destructive text-xs",
							children: e("aiContent.attrFailedCategories", { names: re.map((e) => N.find((t) => t.id === e)?.name ?? `#${e}`).join("، ") })
						}) : null,
						F.data?.length ? /* @__PURE__ */ h("p", {
							role: "status",
							className: "text-muted-foreground text-xs",
							children: e("aiContent.attrJobsProgress", {
								done: F.data.filter(({ job: e }) => e.status === "done").length,
								total: F.data.length,
								failed: F.data.filter(({ job: e }) => ["failed", "cancelled"].includes(e.status)).length
							})
						}) : null,
						/* @__PURE__ */ h("div", {
							className: "max-h-[28rem] overflow-y-auto rounded-md border p-1.5 text-sm",
							children: ae.isLoading ? /* @__PURE__ */ h("p", {
								className: "text-muted-foreground px-1 py-2 text-xs",
								children: e("common.loading")
							}) : de.length === 0 ? /* @__PURE__ */ h("p", {
								className: "text-muted-foreground px-1 py-2 text-xs",
								children: e("products.noCategories")
							}) : de.map(({ node: t, depth: r }) => {
								let i = le.has(t.id);
								return /* @__PURE__ */ g("div", {
									className: `flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-start ${n === t.id ? "bg-muted font-medium" : "hover:bg-muted/60"}`,
									style: { paddingInlineStart: `${.5 + r * .875}rem` },
									children: [
										/* @__PURE__ */ h(Vn, {
											checked: w.includes(t.id),
											disabled: E,
											onCheckedChange: (e) => T((n) => e === !0 ? [...n, t.id] : n.filter((e) => e !== t.id)),
											"aria-label": e("aiContent.attrSelectCategory", { name: t.name })
										}),
										/* @__PURE__ */ h("button", {
											type: "button",
											className: "min-w-0 flex-1 truncate text-start",
											onClick: () => be(t.id),
											children: t.name
										}),
										F.data?.find(({ catId: e }) => e === t.id)?.job.status === "failed" ? /* @__PURE__ */ h("span", {
											className: "text-destructive text-xs",
											title: F.data.find(({ catId: e }) => e === t.id)?.job.error_message,
											children: e("aiContent.attrJobFailed")
										}) : null,
										ue.has(t.id) ? /* @__PURE__ */ h("span", {
											className: "text-muted-foreground shrink-0 text-[10px]",
											children: e("aiContent.attrDraftReady")
										}) : null,
										i ? /* @__PURE__ */ h("span", {
											className: "text-muted-foreground shrink-0 text-[10px]",
											children: e("aiContent.attrMapped")
										}) : null
									]
								}, t.id);
							})
						})
					]
				})] }), /* @__PURE__ */ g(U, { children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: n ? e("aiContent.attrForCategory", { name: N.find((e) => e.id === n)?.name ?? `#${n}` }) : e("aiContent.attrSelectCategoryFirst") }) }), /* @__PURE__ */ h(K, {
					className: "space-y-4",
					children: n ? /* @__PURE__ */ g(m, { children: [
						/* @__PURE__ */ g("div", {
							className: "max-h-72 space-y-1 overflow-y-auto rounded-md border p-2",
							children: [fe.map((e) => {
								let t = e.attribute_id ?? 0, n = e.options ?? [];
								return /* @__PURE__ */ g("label", {
									className: "flex cursor-pointer items-start gap-2 py-1 text-sm",
									children: [/* @__PURE__ */ h(Vn, {
										className: "mt-0.5",
										checked: S.includes(t),
										onCheckedChange: (e) => ye(t, e === !0)
									}), /* @__PURE__ */ g("span", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ h("span", {
											className: "block truncate",
											children: e.label
										}), n.length ? /* @__PURE__ */ h("span", {
											className: "text-muted-foreground block text-xs",
											children: n.join(" · ")
										}) : null]
									})]
								}, t);
							}), fe.length ? null : /* @__PURE__ */ h("p", {
								className: "text-muted-foreground text-xs",
								children: e("aiContent.noCategoryAttributes")
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ h(H, {
									size: "sm",
									disabled: me.isPending,
									onClick: () => void me.mutateAsync(),
									children: e("aiContent.saveMapping")
								}),
								/* @__PURE__ */ h(H, {
									size: "sm",
									variant: "outline",
									disabled: pe.isPending,
									onClick: () => void pe.mutateAsync(),
									children: e("aiContent.suggest")
								}),
								/* @__PURE__ */ h(H, {
									size: "sm",
									variant: "ghost",
									onClick: () => void oe.refetch(),
									children: e("common.refresh")
								})
							]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ h("div", {
									className: "text-sm font-medium",
									children: e("aiContent.attrSuggestTitle")
								}),
								ge.map((t, n) => /* @__PURE__ */ g("div", {
									className: "space-y-1 rounded-md border p-2 text-sm",
									children: [/* @__PURE__ */ g("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ h(q, {
											className: "h-8",
											value: t.label,
											onChange: (e) => {
												x(ge.map((t, r) => r === n ? {
													...t,
													label: e.target.value
												} : t));
											}
										}), /* @__PURE__ */ h(H, {
											size: "sm",
											variant: "ghost",
											onClick: () => x(ge.filter((e, t) => t !== n)),
											children: e("common.delete")
										})]
									}), /* @__PURE__ */ h(q, {
										className: "h-8 text-xs",
										value: (t.options ?? []).join(", "),
										onChange: (e) => {
											let t = e.target.value.split(",").map((e) => e.trim()).filter(Boolean);
											x(ge.map((e, r) => r === n ? {
												...e,
												options: t
											} : e));
										}
									})]
								}, `${t.label}-${n}`)),
								ge.length ? /* @__PURE__ */ h(H, {
									size: "sm",
									variant: "outline",
									disabled: _e.isPending || !!(ee[n] && F.data?.find(({ catId: e }) => e === n)?.job.status !== "done"),
									onClick: () => void _e.mutateAsync(),
									children: e("aiContent.confirmTemplate")
								}) : /* @__PURE__ */ h("p", {
									className: "text-muted-foreground text-sm",
									children: e("aiContent.noAttrDraft")
								})
							]
						})
					] }) : /* @__PURE__ */ h("p", {
						className: "text-muted-foreground text-sm",
						children: e("aiContent.attrSelectCategoryFirst")
					})
				})] })]
			}),
			/* @__PURE__ */ g(U, { children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.attrTemplates") }) }), /* @__PURE__ */ g(K, {
				className: "space-y-2",
				children: [(M.data?.items ?? []).map((t) => /* @__PURE__ */ g("div", {
					className: "flex flex-wrap items-center justify-between gap-2 border-b py-2 text-sm last:border-0",
					children: [/* @__PURE__ */ g("button", {
						type: "button",
						className: "text-start",
						onClick: () => be(t.product_cat_id),
						children: [/* @__PURE__ */ h("div", {
							className: "font-medium",
							children: t.category_name || `#${t.product_cat_id}`
						}), /* @__PURE__ */ h("div", {
							className: "text-muted-foreground",
							children: (t.labels ?? []).map((e) => e.label).join(" · ") || t.attribute_ids.join(", ")
						})]
					}), /* @__PURE__ */ h(H, {
						size: "sm",
						variant: "destructive",
						onClick: () => void ve.mutateAsync(t.product_cat_id),
						children: e("common.delete")
					})]
				}, t.id)), M.data?.items?.length ? null : /* @__PURE__ */ h("p", {
					className: "text-muted-foreground text-sm",
					children: e("aiContent.noTemplates")
				})]
			})] })
		]
	});
}
//#endregion
//#region src/components/ui/label.tsx
function Z({ className: e, ...t }) {
	return /* @__PURE__ */ h(ze, {
		"data-slot": "label",
		className: V("flex items-center gap-2 text-start text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50", e),
		...t
	});
}
//#endregion
//#region ../Modules/ai-content-module/client/pages/AiBlogPage.tsx
function yi() {
	let { t: e } = l(), t = f(), [n, r] = c(8), [i, s] = c({}), [m, _] = c({}), [v, y] = c("all"), b = d({
		queryKey: ["ai-content", "blog-topics"],
		queryFn: () => fi("all"),
		refetchInterval: (e) => (e.state.data?.items ?? []).some((e) => e.status === "queued" || e.status === "pending") ? 4e3 : !1
	});
	X(b), a(() => {
		let e = {};
		for (let t of b.data?.items ?? []) e[t.id] = {
			topic: t.topic,
			focus_keyword: t.focus_keyword
		};
		s((t) => {
			let n = { ...e };
			for (let r of Object.keys(t)) n[r] && t[r] && (t[r].topic !== e[r]?.topic || t[r].focus_keyword !== e[r]?.focus_keyword) && (b.data?.items ?? []).find((e) => e.id === r)?.status === "pending" && (n[r] = t[r]);
			return n;
		});
	}, [b.data?.items]);
	let x = o(() => {
		let e = b.data?.items ?? [];
		return v === "all" ? e.filter((e) => e.status !== "skipped") : e.filter((e) => e.status === v);
	}, [b.data?.items, v]), S = o(() => x.filter((e) => e.status === "pending").map((e) => e.id), [x]), C = o(() => S.filter((e) => m[e]), [S, m]), w = () => void t.invalidateQueries({ queryKey: ["ai-content"] }), T = u({
		mutationFn: () => pi(n),
		onSuccess: () => {
			p.success(e("aiContent.jobQueued")), w();
		},
		onError: (t) => Y(e, t)
	}), E = u({
		mutationFn: (e) => mi(e.id, {
			topic: i[e.id]?.topic ?? e.topic,
			focus_keyword: i[e.id]?.focus_keyword ?? e.focus_keyword,
			category_id: e.category_id,
			category_name: e.category_name
		}),
		onSuccess: () => {
			p.success(e("aiContent.blogTopicApproved")), w();
		},
		onError: (t) => Y(e, t)
	}), D = u({
		mutationFn: () => {
			let e = {};
			for (let t of C) e[t] = i[t] ?? {};
			return hi(C, e);
		},
		onSuccess: (t) => {
			p.success(e("aiContent.blogTopicsApproved", { count: t.approved })), _({}), w();
		},
		onError: (t) => Y(e, t)
	}), O = u({
		mutationFn: (e) => gi(e),
		onSuccess: () => {
			p.success(e("aiContent.blogTopicSkipped")), w();
		},
		onError: (t) => Y(e, t)
	}), k = u({
		mutationFn: (e) => _i(e.post_id, {
			topic: i[e.id]?.topic ?? e.topic,
			focus_keyword: i[e.id]?.focus_keyword ?? e.focus_keyword
		}),
		onSuccess: () => {
			p.success(e("aiContent.blogImageQueued")), w();
		},
		onError: (t) => Y(e, t)
	}), ee = (t) => e(`aiContent.blogTopicStatus.${t}`, { defaultValue: t });
	return /* @__PURE__ */ g("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ g(U, { children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.blogPageTitle") }) }), /* @__PURE__ */ g(K, {
			className: "space-y-3",
			children: [
				/* @__PURE__ */ h("p", {
					className: "text-muted-foreground text-sm",
					children: e("aiContent.blogPageHint")
				}),
				/* @__PURE__ */ g("div", {
					className: "flex flex-wrap items-end gap-2",
					children: [
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, {
								htmlFor: "blog-topic-count",
								children: e("aiContent.blogSuggestCount")
							}), /* @__PURE__ */ h(q, {
								id: "blog-topic-count",
								type: "number",
								min: 1,
								max: 20,
								className: "w-24",
								value: n,
								onChange: (e) => r(Math.min(20, Math.max(1, Number(e.target.value) || 8)))
							})]
						}),
						/* @__PURE__ */ h(H, {
							size: "sm",
							onClick: () => void T.mutateAsync(),
							disabled: T.isPending,
							children: e("aiContent.blogSuggest")
						}),
						C.length > 0 ? /* @__PURE__ */ h(H, {
							size: "sm",
							variant: "secondary",
							disabled: D.isPending,
							onClick: () => void D.mutateAsync(),
							children: e("aiContent.blogApproveSelected", { count: C.length })
						}) : null
					]
				}),
				/* @__PURE__ */ h("div", {
					className: "flex flex-wrap gap-2",
					children: [
						"all",
						"pending",
						"queued",
						"done"
					].map((t) => /* @__PURE__ */ h(H, {
						size: "sm",
						variant: v === t ? "default" : "outline",
						onClick: () => y(t),
						children: e(`aiContent.blogFilter.${t}`)
					}, t))
				})
			]
		})] }), /* @__PURE__ */ g(U, { children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.blogTopicsList") }) }), /* @__PURE__ */ g(K, {
			className: "space-y-3",
			children: [x.map((t) => {
				let n = t.status === "pending";
				return /* @__PURE__ */ g("div", {
					className: "space-y-2 border-b py-3 last:border-0",
					children: [
						/* @__PURE__ */ g("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								n ? /* @__PURE__ */ h(Vn, {
									checked: !!m[t.id],
									onCheckedChange: (e) => _((n) => ({
										...n,
										[t.id]: e === !0
									})),
									"aria-label": e("aiContent.blogSelectTopic")
								}) : null,
								/* @__PURE__ */ h("span", {
									className: "rounded-md bg-muted px-2 py-0.5 text-xs",
									children: ee(t.status)
								}),
								t.category_name ? /* @__PURE__ */ h("span", {
									className: "text-muted-foreground text-xs",
									children: t.category_name
								}) : null,
								t.post_id > 0 && t.edit_url ? /* @__PURE__ */ h("a", {
									className: "text-xs underline-offset-2 hover:underline",
									href: t.edit_url,
									target: "_blank",
									rel: "noreferrer",
									children: e("aiContent.blogOpenPost")
								}) : null,
								t.post_id > 0 && t.status === "done" ? /* @__PURE__ */ h(H, {
									size: "sm",
									variant: "outline",
									disabled: k.isPending,
									onClick: () => void k.mutateAsync(t),
									children: e("aiContent.blogRegenImage")
								}) : null
							]
						}),
						t.angle ? /* @__PURE__ */ h("p", {
							className: "text-muted-foreground text-sm",
							children: t.angle
						}) : null,
						/* @__PURE__ */ g("div", {
							className: "grid gap-2 md:grid-cols-2",
							children: [/* @__PURE__ */ g("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ h(Z, { children: e("aiContent.fieldTopic") }), /* @__PURE__ */ h(q, {
									value: i[t.id]?.topic ?? t.topic,
									disabled: !n,
									onChange: (e) => s((n) => ({
										...n,
										[t.id]: {
											topic: e.target.value,
											focus_keyword: n[t.id]?.focus_keyword ?? t.focus_keyword
										}
									}))
								})]
							}), /* @__PURE__ */ g("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ h(Z, { children: e("aiContent.fieldFocus") }), /* @__PURE__ */ h(q, {
									value: i[t.id]?.focus_keyword ?? t.focus_keyword,
									disabled: !n,
									onChange: (e) => s((n) => ({
										...n,
										[t.id]: {
											topic: n[t.id]?.topic ?? t.topic,
											focus_keyword: e.target.value
										}
									}))
								})]
							})]
						}),
						n ? /* @__PURE__ */ g("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ h(H, {
								size: "sm",
								disabled: E.isPending,
								onClick: () => void E.mutateAsync(t),
								children: e("aiContent.blogApproveWrite")
							}), /* @__PURE__ */ h(H, {
								size: "sm",
								variant: "outline",
								disabled: O.isPending,
								onClick: () => void O.mutateAsync(t.id),
								children: e("aiContent.proposalSkip")
							})]
						}) : null
					]
				}, t.id);
			}), x.length ? null : /* @__PURE__ */ h("p", {
				className: "text-sm text-muted-foreground",
				children: e("aiContent.noBlogTopics")
			})]
		})] })]
	});
}
//#endregion
//#region src/components/ui/textarea.tsx
var bi = /* @__PURE__ */ D((/* @__PURE__ */ T(((e, t) => {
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
})))());
function xi({ className: e, ...t }) {
	return /* @__PURE__ */ h("textarea", {
		"data-slot": "textarea",
		className: V("flex field-sizing-content min-h-16 w-full rounded-md border border-input bg-transparent px-3 py-2 text-base text-start shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:ring-destructive/40", e),
		...t
	});
}
//#endregion
//#region ../Modules/ai-content-module/client/pages/AiCalendarPage.tsx
function Si() {
	let { t: e } = l(), t = f(), [n, r] = c(""), [i, a] = c(""), [o, s] = c(() => (0, bi.default)().format("YYYY-MM-DD")), [m, _] = c("blog"), [v, y] = c(""), b = d({
		queryKey: ["ai-content", "calendar"],
		queryFn: () => Wr()
	});
	X(b);
	let x = () => void t.invalidateQueries({ queryKey: ["ai-content"] }), S = u({
		mutationFn: () => Gr({
			slot_date: o,
			content_type: m,
			topic: n,
			focus_keyword: i || n
		}),
		onSuccess: () => {
			p.success(e("common.saved")), r(""), a(""), x();
		},
		onError: (t) => Y(e, t)
	}), C = u({
		mutationFn: () => Kr({
			topics: v,
			start_date: o,
			content_type: m,
			focus_keyword: i
		}),
		onSuccess: (t) => {
			p.success(e("aiContent.bulkCreated", { count: t.created })), y(""), x();
		},
		onError: (t) => Y(e, t)
	}), w = u({
		mutationFn: (e) => qr(e),
		onSuccess: () => {
			p.success(e("common.deleted")), x();
		},
		onError: (t) => Y(e, t)
	}), T = u({
		mutationFn: Jr,
		onSuccess: () => {
			p.success(e("aiContent.dueQueued")), x();
		},
		onError: (t) => Y(e, t)
	});
	return /* @__PURE__ */ g("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ h("div", {
				className: "flex flex-wrap gap-2",
				children: /* @__PURE__ */ h(H, {
					size: "sm",
					onClick: () => void T.mutateAsync(),
					disabled: T.isPending,
					children: e("aiContent.runDue")
				})
			}),
			/* @__PURE__ */ g(U, { children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.addSlot") }) }), /* @__PURE__ */ g(K, {
				className: "grid gap-3 md:grid-cols-2",
				children: [
					/* @__PURE__ */ g("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ h(Z, { children: e("aiContent.fieldDate") }), /* @__PURE__ */ h(q, {
							type: "date",
							value: o,
							onChange: (e) => s(e.target.value)
						})]
					}),
					/* @__PURE__ */ g("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ h(Z, { children: e("aiContent.fieldType") }), /* @__PURE__ */ g("select", {
							className: "flex h-9 w-full rounded-md border bg-background px-3 text-sm",
							value: m,
							onChange: (e) => _(e.target.value),
							children: [/* @__PURE__ */ h("option", {
								value: "blog",
								children: e("aiContent.typeBlog")
							}), /* @__PURE__ */ h("option", {
								value: "product",
								children: e("aiContent.typeProduct")
							})]
						})]
					}),
					/* @__PURE__ */ g("div", {
						className: "space-y-1 md:col-span-2",
						children: [/* @__PURE__ */ h(Z, { children: e("aiContent.fieldTopic") }), /* @__PURE__ */ h(q, {
							value: n,
							onChange: (e) => r(e.target.value)
						})]
					}),
					/* @__PURE__ */ g("div", {
						className: "space-y-1 md:col-span-2",
						children: [/* @__PURE__ */ h(Z, { children: e("aiContent.fieldFocus") }), /* @__PURE__ */ h(q, {
							value: i,
							onChange: (e) => a(e.target.value)
						})]
					}),
					/* @__PURE__ */ h(H, {
						disabled: !n.trim() || S.isPending,
						onClick: () => void S.mutateAsync(),
						children: e("common.save")
					})
				]
			})] }),
			/* @__PURE__ */ g(U, { children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.bulkTopics") }) }), /* @__PURE__ */ g(K, {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ h("p", {
						className: "text-sm text-muted-foreground",
						children: e("aiContent.bulkHint")
					}),
					/* @__PURE__ */ h(xi, {
						rows: 6,
						value: v,
						onChange: (e) => y(e.target.value)
					}),
					/* @__PURE__ */ h(H, {
						disabled: !v.trim() || C.isPending,
						onClick: () => void C.mutateAsync(),
						children: e("aiContent.bulkCreate")
					})
				]
			})] }),
			/* @__PURE__ */ g(U, { children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.calendarList") }) }), /* @__PURE__ */ g(K, {
				className: "space-y-2",
				children: [(b.data?.items ?? []).map((t) => /* @__PURE__ */ g("div", {
					className: "flex flex-wrap items-center justify-between gap-2 border-b py-2 text-sm last:border-0",
					children: [/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ g("div", {
						className: "font-medium",
						children: [
							t.slot_date,
							" · ",
							t.content_type,
							" · ",
							t.status
						]
					}), /* @__PURE__ */ g("div", { children: [
						t.topic,
						" — ",
						/* @__PURE__ */ h("span", {
							className: "text-muted-foreground",
							children: t.focus_keyword
						})
					] })] }), /* @__PURE__ */ h(H, {
						size: "sm",
						variant: "destructive",
						onClick: () => void w.mutateAsync(t.id),
						children: e("common.delete")
					})]
				}, t.id)), b.data?.items?.length ? null : /* @__PURE__ */ h("p", {
					className: "text-sm text-muted-foreground",
					children: e("aiContent.noSlots")
				})]
			})] })
		]
	});
}
//#endregion
//#region src/components/ui/skeleton.tsx
function Ci({ className: e, ...t }) {
	return /* @__PURE__ */ h("div", {
		"data-slot": "skeleton",
		className: V("animate-pulse rounded-md bg-accent", e),
		...t
	});
}
//#endregion
//#region src/components/ui/badge.tsx
var wi = A("inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3", {
	variants: { variant: {
		default: "bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
		secondary: "bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
		destructive: "bg-destructive text-white focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40 [a&]:hover:bg-destructive/90",
		outline: "border-primary/30 text-foreground [a&]:hover:bg-primary [a&]:hover:text-primary-foreground",
		ghost: "[a&]:hover:bg-primary/10 [a&]:hover:text-primary",
		link: "text-primary underline-offset-4 [a&]:hover:underline"
	} },
	defaultVariants: { variant: "default" }
});
function Ti({ className: e, variant: t = "default", asChild: n = !1, ...r }) {
	return /* @__PURE__ */ h(n ? Ve : "span", {
		"data-slot": "badge",
		"data-variant": t,
		className: V(wi({ variant: t }), e),
		...r
	});
}
//#endregion
//#region src/lib/aiJobProgress.ts
var Ei = [
	"queued",
	"layout",
	"visual",
	"provider",
	"seo",
	"writing",
	"done"
];
function Di(e) {
	if (!e) return "queued";
	if (e.status === "done") return "done";
	if (e.status === "failed") return "failed";
	if (e.status === "cancelled") return "cancelled";
	let t = String(e.result_summary || "").toLowerCase();
	return Ei.includes(t) ? t : e.status === "running" ? "provider" : "queued";
}
function Oi(e) {
	return {
		queued: 8,
		layout: 22,
		visual: 45,
		provider: 40,
		seo: 65,
		writing: 85,
		done: 100,
		failed: 100,
		cancelled: 100
	}[e] ?? 15;
}
//#endregion
//#region src/components/currency/IrtIcon.tsx
function ki({ className: e }) {
	return /* @__PURE__ */ g("svg", {
		width: "13",
		height: "12",
		viewBox: "0 0 13 12",
		fill: "none",
		xmlns: "http://www.w3.org/2000/svg",
		className: V("inline-block h-[0.85em] w-auto shrink-0 align-[-0.12em]", e),
		"aria-hidden": !0,
		children: [
			/* @__PURE__ */ h("path", {
				d: "M2.32002 6.11782C2.63548 5.96391 2.87208 5.81 3.10867 5.57913C3.2664 5.34826 3.42413 5.11739 3.58186 4.88652C3.66073 4.57869 3.73959 4.27087 3.73959 3.96304H11.2318C11.705 3.96304 12.0993 3.80913 12.4147 3.57826C12.6513 3.27043 12.8091 2.88565 12.8091 2.34696V0.5H11.7838V2.27C11.7838 2.65478 11.5472 2.88565 11.1529 2.88565H3.73959V2.50087C3.73959 2.11609 3.66073 1.88522 3.58186 1.57739C3.58186 1.34652 3.42413 1.11565 3.2664 0.961739C3.10867 0.807826 2.95094 0.730869 2.79321 0.653913C2.55662 0.576956 2.32002 0.5 2.16229 0.5C1.84683 0.5 1.61024 0.576956 1.37364 0.653913C1.21591 0.807826 0.979316 0.884782 0.900451 1.11565C0.742721 1.26956 0.584991 1.42348 0.584991 1.65435C0.506126 1.88522 0.427261 2.11609 0.427261 2.34696C0.427261 2.57782 0.427261 2.80869 0.506126 3.03956C0.584991 3.27043 0.663856 3.42435 0.742721 3.57826C0.900451 3.65521 1.05818 3.80913 1.29478 3.88608C1.53137 3.96304 1.76797 3.96304 2.16229 3.96304H2.79321C2.79321 4.11695 2.71435 4.27087 2.71435 4.42478C2.63548 4.57869 2.47775 4.7326 2.39889 4.88652C2.32002 4.96347 2.16229 5.04043 1.9257 5.11739C1.76797 5.19434 1.53137 5.2713 1.29478 5.2713H0.269531V6.34869H1.29478C1.6891 6.27173 2.00456 6.19478 2.32002 6.11782ZM2.16229 2.88565C1.84683 2.88565 1.6891 2.88565 1.53137 2.73174C1.45251 2.65478 1.37364 2.50087 1.37364 2.27C1.37364 2.03913 1.45251 1.80826 1.53137 1.7313C1.6891 1.65435 1.84683 1.57739 2.08343 1.57739C2.32002 1.57739 2.47775 1.65435 2.63548 1.80826C2.79321 1.96217 2.79321 2.19304 2.79321 2.50087V2.96261H2.16229V2.88565Z",
				fill: "currentColor"
			}),
			/* @__PURE__ */ h("path", {
				d: "M10.4422 0.5H7.44531V1.42348H10.4422V0.5Z",
				fill: "currentColor"
			}),
			/* @__PURE__ */ h("path", {
				d: "M12.7298 8.50383C12.6509 8.27296 12.5721 8.11905 12.4143 7.96514C12.2566 7.81122 12.0989 7.65731 11.8623 7.58035C11.7046 7.5034 11.468 7.42644 11.2314 7.42644C10.9948 7.42644 10.7582 7.5034 10.5216 7.58035C10.285 7.65731 10.1273 7.81122 9.96953 7.96514C9.8118 8.11905 9.73293 8.27296 9.65407 8.50383C9.5752 8.7347 9.5752 8.96557 9.5752 9.19644V9.42731C9.5752 9.65818 9.49634 9.73513 9.41747 9.88905C9.25974 9.966 9.10201 10.043 8.86542 10.043H8.54996C8.39223 10.043 8.2345 9.966 8.15563 9.88905C8.07677 9.73513 7.9979 9.58122 7.9979 9.42731V5.7334H6.97266V9.58122C6.97266 9.88905 6.97266 10.1199 7.05152 10.2738C7.13039 10.4277 7.20925 10.5817 7.36698 10.7356C7.52471 10.8125 7.60358 10.9664 7.84017 10.9664C7.9979 11.0434 8.15563 11.0434 8.39223 11.0434H8.94428C9.10201 11.0434 9.33861 10.9664 9.49634 10.8895C9.65407 10.8125 9.89066 10.6586 9.96953 10.4277C10.1273 10.6586 10.285 10.8125 10.5216 10.8895C10.7582 10.9664 10.9948 11.0434 11.3102 11.0434C11.7834 11.0434 12.2566 10.8895 12.4932 10.5817C12.8087 10.2738 12.9664 9.81209 12.9664 9.2734C12.8875 8.96557 12.8087 8.7347 12.7298 8.50383ZM11.2314 9.966C10.9948 9.966 10.837 9.88905 10.7582 9.81209C10.5216 9.65818 10.5216 9.50427 10.5216 9.2734C10.5216 9.04253 10.6004 8.88861 10.6793 8.7347C10.7582 8.58079 10.9948 8.50383 11.2314 8.50383C11.468 8.50383 11.7046 8.58079 11.7834 8.7347C11.8623 8.88861 11.9412 9.04253 11.9412 9.2734C11.8623 9.73513 11.6257 9.966 11.2314 9.966Z",
				fill: "currentColor"
			}),
			/* @__PURE__ */ h("path", {
				d: "M4.92256 8.50364C4.92256 8.73451 4.92256 8.88842 4.8437 9.11929C4.76484 9.2732 4.68597 9.42712 4.60711 9.58103C4.44938 9.73494 4.29165 9.8119 4.13392 9.88886C3.97619 9.96581 3.73959 10.0428 3.42413 10.0428H2.71435C2.47775 10.0428 2.24116 10.0428 2.00456 9.96581C1.84683 9.8119 1.6891 9.73494 1.61024 9.58103C1.53137 9.42712 1.37364 9.2732 1.37364 9.11929C1.29478 8.96538 1.29478 8.73451 1.29478 8.50364V7.65712H0.269531V8.5806C0.269531 9.35016 0.506126 9.96581 0.900451 10.4276C1.29478 10.8893 1.84683 11.1202 2.63548 11.1202H3.42413C3.81846 11.1202 4.13392 11.0432 4.44938 10.8893C4.76484 10.7354 5.00143 10.5815 5.23803 10.3506C5.47462 10.1197 5.63235 9.8119 5.71122 9.50407C5.79008 9.19625 5.86894 8.88842 5.86894 8.50364V5.73321L4.8437 5.65625L4.92256 8.50364Z",
				fill: "currentColor"
			}),
			/* @__PURE__ */ h("path", {
				d: "M3.73962 7.42578H2.55664V8.50317H3.73962V7.42578Z",
				fill: "currentColor"
			})
		]
	});
}
//#endregion
//#region src/lib/currency.ts
var Ai = /تومان|toman|irt/i;
function ji(e) {
	return e.replace(/&nbsp;/gi, " ").replace(/&#160;/g, " ").replace(/&#x0*a0;/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, "\"").replace(/&#(\d+);/g, (e, t) => {
		let n = Number(t);
		return Number.isFinite(n) ? String.fromCharCode(n) : e;
	}).replace(/\u00a0/g, " ");
}
function Mi(e, t) {
	let n = (e ?? "").trim(), r = (t ?? "").trim();
	if (!n && !r) return !1;
	let i = n.toUpperCase();
	return !!(i === "IRT" || i === "TOMAN" || i === "IRHT" || Ai.test(n) || Ai.test(r));
}
var Ni = {
	"۰": "0",
	"۱": "1",
	"۲": "2",
	"۳": "3",
	"۴": "4",
	"۵": "5",
	"۶": "6",
	"۷": "7",
	"۸": "8",
	"۹": "9",
	"٠": "0",
	"١": "1",
	"٢": "2",
	"٣": "3",
	"٤": "4",
	"٥": "5",
	"٦": "6",
	"٧": "7",
	"٨": "8",
	"٩": "9"
};
function Pi(e) {
	return e.toLowerCase().startsWith("fa");
}
function Fi(e) {
	return e.replace(/\d/g, (e) => "۰۱۲۳۴۵۶۷۸۹"[parseInt(e, 10)] ?? e);
}
function Ii(e) {
	return e.replace(/[۰-۹٠-٩]/g, (e) => Ni[e] ?? e);
}
function Li(e, t) {
	return Pi(t) ? Fi(e) : e;
}
//#endregion
//#region src/lib/formatNumber.ts
function Ri(e, t) {
	let n = Number.isFinite(e) ? e : 0, r = Pi(t) ? "fa-IR" : "en-US", i = new Intl.NumberFormat(r, { maximumFractionDigits: 2 }).format(n);
	return Pi(t) ? Fi(i) : i;
}
//#endregion
//#region src/components/currency/MoneyDisplay.tsx
var zi = /تومان|toman|irt/gi;
function Bi(e) {
	if (typeof e == "number") return Number.isFinite(e) ? e : 0;
	let t = Ii(ji(e)).replace(zi, "").replace(/[^\d.-]/g, ""), n = parseFloat(t);
	return Number.isFinite(n) ? n : NaN;
}
function Vi({ amount: e, currency: t, currencySymbol: n, locale: r, className: i, amountClassName: a, prefix: o }) {
	let s = Bi(e), c = Number.isFinite(s) ? Ri(s, r) : Li(Ii(ji(String(e))).replace(zi, "").trim(), r), l = Mi(t, n) || !t?.trim() && !n?.trim();
	return /* @__PURE__ */ g("span", {
		className: V("inline-flex items-baseline gap-1", i),
		dir: "ltr",
		children: [
			o,
			l ? /* @__PURE__ */ h(ki, {}) : null,
			/* @__PURE__ */ h("span", {
				className: a,
				children: c
			}),
			!l && t ? /* @__PURE__ */ h("span", {
				className: "text-muted-foreground text-[0.85em]",
				children: t
			}) : null
		]
	});
}
//#endregion
//#region ../Modules/ai-content-module/client/components/AiToman.tsx
function Q({ amount: e, locale: t, className: n }) {
	return /* @__PURE__ */ h(Vi, {
		amount: Number.isFinite(e) ? e : 0,
		currency: "IRT",
		locale: t,
		className: n
	});
}
//#endregion
//#region ../Modules/ai-content-module/client/components/AiJobCard.tsx
function Hi(e) {
	return e.target_type === "calendar" ? "/ai-content/calendar" : e.target_id < 1 ? null : e.target_type === "product" ? `/shop/products/${e.target_id}` : e.target_type === "post" ? `/magazine/posts/${e.target_id}` : e.target_type === "product_cat" || e.target_type === "product_brand" ? "/ai-content/taxonomies" : null;
}
function Ui(e) {
	return e.status === "pending" || e.status === "running";
}
function Wi(e) {
	return e === "done" ? "default" : e === "failed" || e === "cancelled" ? "destructive" : e === "running" ? "secondary" : "outline";
}
function Gi(e, t) {
	if (!e) return "";
	let n = e.includes("T") ? e : `${e.replace(" ", "T")}Z`, r = new Date(n);
	return Number.isNaN(r.getTime()) ? e : new Intl.DateTimeFormat(t.startsWith("fa") ? "fa-IR" : "en-GB", {
		dateStyle: "medium",
		timeStyle: "short"
	}).format(r);
}
function Ki(e, t) {
	let n = e.trim();
	return /cURL error 28|timed out|timeout/i.test(n) ? {
		title: t("aiContent.jobError.timeout"),
		detail: n
	} : /cURL error/i.test(n) ? {
		title: t("aiContent.jobError.network"),
		detail: n
	} : /content_kw|Focus keyword missing from product content|کلمه کلیدی در متن محصول/i.test(n) ? {
		title: t("aiContent.jobError.contentKw"),
		detail: n
	} : /title_kw|Focus keyword missing from title/i.test(n) ? {
		title: t("aiContent.jobError.titleKw"),
		detail: n
	} : /desc_kw|Focus keyword missing from SEO meta/i.test(n) ? {
		title: t("aiContent.jobError.descKw"),
		detail: n
	} : /SEO checks failed/i.test(n) ? {
		title: t("aiContent.jobError.seoGeneric"),
		detail: n
	} : {
		title: n,
		detail: ""
	};
}
function qi({ job: e, onRetry: t, onCancel: n, retryPending: r, cancelPending: i }) {
	let { t: a, i18n: o } = l(), s = Hi(e), c = (e.target_title || "").trim() || a("aiContent.jobUntitled"), u = s ? /* @__PURE__ */ h(_, {
		className: "hover:underline underline-offset-2",
		to: s,
		children: c
	}) : /* @__PURE__ */ h("span", { children: c }), d = e.error_message ? Ki(e.error_message, a) : null, f = !!(t || n);
	return /* @__PURE__ */ g("div", {
		className: "flex flex-wrap items-start justify-between gap-3 border-b py-3 last:border-0",
		children: [/* @__PURE__ */ g("div", {
			className: "min-w-0 flex-1 space-y-2",
			children: [
				/* @__PURE__ */ h("div", {
					className: "text-sm font-semibold leading-snug",
					children: u
				}),
				/* @__PURE__ */ g("div", {
					className: "flex flex-wrap gap-1.5",
					children: [
						/* @__PURE__ */ h(Ti, {
							variant: "outline",
							children: a("aiContent.jobId", { id: e.id })
						}),
						/* @__PURE__ */ h(Ti, {
							variant: "secondary",
							children: a(`aiContent.jobType.${e.job_type}`, { defaultValue: e.job_type })
						}),
						/* @__PURE__ */ h(Ti, {
							variant: Wi(e.status),
							children: a(`aiContent.jobStatus.${e.status}`, { defaultValue: e.status })
						}),
						e.provider ? /* @__PURE__ */ h(Ti, {
							variant: "outline",
							children: e.provider
						}) : null,
						e.model ? /* @__PURE__ */ h(Ti, {
							variant: "outline",
							children: e.model
						}) : null
					]
				}),
				/* @__PURE__ */ g("div", {
					className: "flex flex-wrap gap-1.5",
					children: [
						e.target_type ? /* @__PURE__ */ g(Ti, {
							variant: "outline",
							children: [a(`aiContent.targetType.${e.target_type}`, { defaultValue: e.target_type }), e.target_id > 0 ? ` #${e.target_id}` : ""]
						}) : null,
						e.attempts > 0 ? /* @__PURE__ */ h(Ti, {
							variant: "outline",
							children: a("aiContent.jobsAttempts", { count: e.attempts })
						}) : null,
						e.tokens_in > 0 ? /* @__PURE__ */ h(Ti, {
							variant: "outline",
							children: a("aiContent.jobTokensIn", { count: e.tokens_in })
						}) : null,
						e.tokens_out > 0 ? /* @__PURE__ */ h(Ti, {
							variant: "outline",
							children: a("aiContent.jobTokensOut", { count: e.tokens_out })
						}) : null,
						Number(e.cost_toman) > 0 ? /* @__PURE__ */ g(Ti, {
							variant: "outline",
							className: "gap-1",
							children: [/* @__PURE__ */ h(Q, {
								amount: Number(e.cost_toman),
								locale: o.language
							}), e.cost_estimated ? ` · ${a("aiContent.costApprox")}` : ""]
						}) : null,
						e.created_at ? /* @__PURE__ */ h(Ti, {
							variant: "outline",
							children: Gi(e.created_at, o.language)
						}) : null
					]
				}),
				d ? /* @__PURE__ */ g("div", {
					className: "border-destructive/30 bg-destructive/5 text-destructive space-y-0.5 rounded-md border px-2.5 py-2 text-xs",
					children: [/* @__PURE__ */ h("div", {
						className: "font-medium",
						children: d.title
					}), d.detail && d.detail !== d.title ? /* @__PURE__ */ h("div", {
						className: "text-destructive/80 break-words",
						children: d.detail
					}) : null]
				}) : Ui(e) ? /* @__PURE__ */ g("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ h("div", {
						className: "bg-muted h-1.5 overflow-hidden rounded-full",
						children: /* @__PURE__ */ h("div", {
							className: "bg-primary h-full transition-[width] duration-500",
							style: { width: `${Oi(Di(e))}%` }
						})
					}), /* @__PURE__ */ h("div", {
						className: "text-muted-foreground text-xs",
						children: a(`aiContent.phase.${Di(e)}`, { defaultValue: Di(e) })
					})]
				}) : e.result_summary && ![
					"queued",
					"layout",
					"visual",
					"provider",
					"seo",
					"writing",
					"done",
					"cancelled"
				].includes(e.result_summary) ? /* @__PURE__ */ h("div", {
					className: "text-muted-foreground text-xs",
					children: e.result_summary
				}) : null
			]
		}), f ? /* @__PURE__ */ g("div", {
			className: "flex shrink-0 gap-2",
			children: [Ui(e) && n ? /* @__PURE__ */ h(H, {
				size: "sm",
				variant: "outline",
				disabled: i,
				onClick: () => n(e.id),
				children: a("aiContent.jobsCancel")
			}) : null, (e.status === "failed" || e.status === "cancelled") && t ? /* @__PURE__ */ h(H, {
				size: "sm",
				variant: "outline",
				disabled: r,
				onClick: () => t(e.id),
				children: a("aiContent.retry")
			}) : null]
		}) : null]
	});
}
//#endregion
//#region ../Modules/ai-content-module/client/pages/AiJobsPage.tsx
var Ji = [
	"",
	"pending",
	"running",
	"failed",
	"cancelled",
	"done"
];
function Yi() {
	let { t: e, i18n: t } = l(), n = f(), [r, i] = v(), a = r.get("status") ?? "", o = Ji.includes(a) ? a : "", s = d({
		queryKey: [
			"ai-content",
			"jobs",
			o
		],
		queryFn: () => kr({
			status: o || void 0,
			limit: 80
		}),
		refetchInterval: (e) => (e.state.data?.items ?? []).some(Ui) ? 2e3 : !1
	});
	X(s);
	let c = d({
		queryKey: ["ai-content", "queue"],
		queryFn: Pr
	});
	X(c);
	let m = !!c.data?.paused, _ = u({
		mutationFn: (e) => Ar(e),
		onSuccess: () => {
			p.success(e("aiContent.jobRetried")), n.invalidateQueries({ queryKey: ["ai-content"] });
		},
		onError: (t) => Y(e, t)
	}), y = u({
		mutationFn: async () => {
			let e = 0;
			for (let t = 0; t < 200; t++) {
				let t = (await kr({ limit: 80 })).items ?? [];
				if (t.some((e) => e.status === "running")) {
					await new Promise((e) => setTimeout(e, 2e3));
					continue;
				}
				if (!t.some((e) => e.status === "pending")) break;
				let n = await jr(1);
				if (n.paused) return {
					processed: [],
					count: e,
					paused: !0
				};
				if ((n.count || 0) < 1) break;
				e += n.count, await new Promise((e) => setTimeout(e, 1500));
			}
			return {
				processed: [],
				count: e
			};
		},
		onSuccess: (t) => {
			if (t.paused) {
				p.message(e("aiContent.queuePausedHint"));
				return;
			}
			p.success(e("aiContent.jobsRunDueDone", { count: t.count })), n.invalidateQueries({ queryKey: ["ai-content"] });
		},
		onError: (t) => Y(e, t)
	}), b = u({
		mutationFn: (e) => Fr(e),
		onSuccess: (t) => {
			n.setQueryData(["ai-content", "queue"], { paused: t.paused }), p.success(t.paused ? e("aiContent.queuePaused") : e("aiContent.queueResumed")), n.invalidateQueries({ queryKey: ["ai-content"] });
		},
		onError: (t) => Y(e, t)
	}), x = u({
		mutationFn: (e) => Mr(e),
		onSuccess: () => {
			p.success(e("aiContent.jobCancelled")), n.invalidateQueries({ queryKey: ["ai-content"] });
		},
		onError: (t) => Y(e, t)
	}), S = u({
		mutationFn: () => Nr(),
		onSuccess: (t) => {
			p.success(e("aiContent.jobsCancelledCount", { count: t.count })), n.invalidateQueries({ queryKey: ["ai-content"] });
		},
		onError: (t) => Y(e, t)
	}), C = (e) => {
		let t = new URLSearchParams(r);
		e ? t.set("status", e) : t.delete("status"), i(t, { replace: !0 });
	}, w = (s.data?.items ?? []).some((e) => e.status === "pending"), T = s.data?.items ?? [], E = T.reduce((e, t) => e + (Number(t.cost_toman) || 0), 0), D = T.reduce((e, t) => e + (t.tokens_in || 0), 0), O = T.reduce((e, t) => e + (t.tokens_out || 0), 0);
	return /* @__PURE__ */ g("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ h("div", {
				className: "flex flex-wrap items-center gap-2",
				children: Ji.map((t) => /* @__PURE__ */ h(H, {
					size: "sm",
					variant: o === t ? "default" : "outline",
					onClick: () => C(t),
					children: e(t ? `aiContent.jobsFilter.${t}` : "aiContent.jobsFilter.all")
				}, t || "all"))
			}),
			/* @__PURE__ */ g("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ h(H, {
						size: "sm",
						variant: m ? "default" : "outline",
						disabled: b.isPending,
						onClick: () => void b.mutateAsync(!m),
						children: e(m ? "aiContent.queueResume" : "aiContent.queuePause")
					}),
					/* @__PURE__ */ h(H, {
						size: "sm",
						variant: "outline",
						disabled: S.isPending || !w,
						onClick: () => void S.mutateAsync(),
						children: e("aiContent.jobsCancelPending")
					}),
					/* @__PURE__ */ h(H, {
						size: "sm",
						className: "ms-auto",
						disabled: y.isPending || m,
						onClick: () => void y.mutateAsync(),
						children: y.isPending ? e("aiContent.jobsRunDueRunning") : e("aiContent.jobsRunDue")
					})
				]
			}),
			m ? /* @__PURE__ */ h("p", {
				className: "text-muted-foreground text-sm",
				children: e("aiContent.queuePausedHint")
			}) : null,
			T.length ? /* @__PURE__ */ g("p", {
				className: "text-muted-foreground text-sm",
				children: [
					e("aiContent.jobsCostTotal"),
					" ",
					/* @__PURE__ */ h(Q, {
						amount: E,
						locale: t.language
					}),
					D || O ? ` · ${e("aiContent.jobsTokens", {
						inCount: D,
						outCount: O
					})}` : ""
				]
			}) : null,
			/* @__PURE__ */ g(U, { children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.jobsPageTitle") }) }), /* @__PURE__ */ g(K, {
				className: "space-y-2",
				children: [
					s.isPending ? /* @__PURE__ */ h(Ci, { className: "h-24 w-full rounded-xl" }) : null,
					(s.data?.items ?? []).map((e) => /* @__PURE__ */ h(qi, {
						job: e,
						retryPending: _.isPending,
						cancelPending: x.isPending,
						onRetry: (e) => void _.mutateAsync(e),
						onCancel: (e) => void x.mutateAsync(e)
					}, e.id)),
					!s.isPending && !s.data?.items?.length ? /* @__PURE__ */ h("p", {
						className: "text-sm text-muted-foreground",
						children: e("aiContent.noJobs")
					}) : null
				]
			})] })
		]
	});
}
//#endregion
//#region ../Modules/ai-content-module/client/pages/AiOverviewPage.tsx
var Xi = {
	pending: "/ai-content/jobs?status=pending",
	failed: "/ai-content/jobs?status=failed",
	done: "/ai-content/jobs?status=done",
	calendar: "/ai-content/calendar"
};
function Zi() {
	let { t: e, i18n: t } = l(), n = f(), [r, i] = c(0), [a, o] = c([]), s = d({
		queryKey: ["ai-content", "overview"],
		queryFn: wr,
		refetchInterval: (e) => (e.state.data?.jobs_pending ?? 0) > 0 ? 3e3 : !1
	});
	X(s);
	let v = d({
		queryKey: [
			"ai-content",
			"jobs",
			"recent"
		],
		queryFn: () => kr({ limit: 8 }),
		refetchInterval: (e) => (e.state.data?.items ?? []).some((e) => e.status === "pending" || e.status === "running") ? 3e3 : !1
	});
	X(v);
	let y = u({
		mutationFn: (e) => Ar(e),
		onSuccess: () => {
			p.success(e("aiContent.jobRetried")), n.invalidateQueries({ queryKey: ["ai-content"] });
		},
		onError: (t) => Y(e, t)
	}), b = d({
		queryKey: ["ai-content", "site-analysis"],
		queryFn: () => J("ai-content/site-analysis")
	}), x = u({
		mutationFn: () => J("ai-content/site-analysis", { method: "POST" }),
		onSuccess: () => {
			i(0), n.invalidateQueries({ queryKey: ["ai-content", "site-analysis"] });
		},
		onError: (t) => Y(e, t)
	}), S = u({
		mutationFn: (e) => J("ai-content/site-analysis/fix-image-alt", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				product_id: e.product_id,
				image_id: e.image_id
			})
		}),
		onSuccess: (t, n) => {
			o((e) => [...e, n.image_id]), p.success(e("aiContent.analysisFixSuccess"));
		},
		onError: (t) => Y(e, t)
	}), C = s.data, w = b.data?.items ?? [], T = r === 0 ? x.data ?? w[0] : w[r], E = T?.measurements.commerce_last_30_days, D = T?.measurements.published_product_stock, O = T?.measurements.homepage_probe;
	return /* @__PURE__ */ g("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ g(U, { children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.siteAnalysisTitle") }) }), /* @__PURE__ */ g(K, {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ h("p", {
						className: "text-muted-foreground text-sm",
						children: e("aiContent.siteAnalysisHint")
					}),
					/* @__PURE__ */ h(H, {
						size: "sm",
						disabled: x.isPending,
						onClick: () => x.mutate(),
						children: e("aiContent.siteAnalysisRun")
					}),
					w.length > 1 ? /* @__PURE__ */ g("label", {
						className: "flex items-center gap-2 text-sm",
						children: [e("aiContent.analysisHistory"), /* @__PURE__ */ h("select", {
							className: "rounded border bg-background p-1",
							value: r,
							onChange: (e) => i(Number(e.target.value)),
							children: w.map((e, t) => /* @__PURE__ */ g("option", {
								value: t,
								children: [e.date, " UTC"]
							}, t))
						})]
					}) : null,
					T ? /* @__PURE__ */ g(m, { children: [
						T.date ? /* @__PURE__ */ g("p", {
							className: "text-muted-foreground text-xs",
							children: [
								e("aiContent.analysisReportDate"),
								": ",
								T.date,
								" UTC"
							]
						}) : null,
						/* @__PURE__ */ g("div", {
							className: "grid gap-2 sm:grid-cols-2 lg:grid-cols-3",
							children: [
								E ? /* @__PURE__ */ g("div", {
									className: "rounded border p-3 text-sm",
									children: [/* @__PURE__ */ h("p", {
										className: "font-semibold",
										children: e("aiContent.analysisCommerce")
									}), [
										"order_count",
										"revenue",
										"avg_order_value",
										"visitors",
										"conversion_rate_pct",
										"new_customers",
										"returning_customers"
									].map((t) => E[t] == null ? null : /* @__PURE__ */ g("p", { children: [
										e(`aiContent.analysisMetric.${t}`),
										": ",
										String(E[t]),
										["revenue", "avg_order_value"].includes(t) ? ` ${String(E.currency ?? "")}` : "",
										t === "conversion_rate_pct" ? "%" : ""
									] }, t))]
								}) : null,
								D && Object.keys(D).length ? /* @__PURE__ */ g("div", {
									className: "rounded border p-3 text-sm",
									children: [/* @__PURE__ */ h("p", {
										className: "font-semibold",
										children: e("aiContent.analysisStock")
									}), [
										"instock",
										"outofstock",
										"onbackorder"
									].map((t) => D[t] == null ? null : /* @__PURE__ */ g("p", { children: [
										e(`aiContent.analysisMetric.${t}`),
										": ",
										String(D[t])
									] }, t))]
								}) : null,
								O ? /* @__PURE__ */ g("div", {
									className: "rounded border p-3 text-sm",
									children: [
										/* @__PURE__ */ h("p", {
											className: "font-semibold",
											children: e("aiContent.analysisProbe")
										}),
										/* @__PURE__ */ h("p", { children: O.available ? `${String(O.server_request_ms)} ms · HTTP ${String(O.http_status)}` : e("aiContent.analysisUnavailable") }),
										/* @__PURE__ */ h("p", {
											className: "text-muted-foreground text-xs",
											children: e("aiContent.analysisProbeHint")
										})
									]
								}) : null
							]
						}),
						/* @__PURE__ */ g("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ h(H, {
									asChild: !0,
									variant: "outline",
									size: "sm",
									children: /* @__PURE__ */ h(_, {
										to: "/ai-content/products",
										children: e("aiContent.analysisProductAction")
									})
								}),
								/* @__PURE__ */ h(H, {
									asChild: !0,
									variant: "outline",
									size: "sm",
									children: /* @__PURE__ */ h(_, {
										to: "/ai-content/pages",
										children: e("aiContent.analysisPageAction")
									})
								}),
								/* @__PURE__ */ h(H, {
									asChild: !0,
									variant: "outline",
									size: "sm",
									children: /* @__PURE__ */ h(_, {
										to: "/analytics/commerce",
										children: e("aiContent.analysisCommerceAction")
									})
								})
							]
						}),
						T.actions?.some((e) => e.type === "missing_product_image_alt" && !a.includes(e.image_id)) ? /* @__PURE__ */ g("div", {
							className: "space-y-2 rounded border p-3",
							children: [
								/* @__PURE__ */ h("p", {
									className: "font-semibold text-sm",
									children: e("aiContent.analysisFixTitle")
								}),
								/* @__PURE__ */ h("p", {
									className: "text-muted-foreground text-xs",
									children: e("aiContent.analysisFixHint")
								}),
								T.actions.filter((e) => e.type === "missing_product_image_alt" && !a.includes(e.image_id)).map((t) => /* @__PURE__ */ g("div", {
									className: "flex flex-wrap items-center justify-between gap-2 text-sm",
									children: [/* @__PURE__ */ h("span", { children: t.product_title }), /* @__PURE__ */ h(H, {
										variant: "outline",
										size: "sm",
										disabled: S.isPending,
										onClick: () => {
											window.confirm(e("aiContent.analysisFixConfirm", { title: t.product_title })) && S.mutate(t);
										},
										children: e("aiContent.analysisFixButton")
									})]
								}, `${t.product_id}-${t.image_id}`))
							]
						}) : null,
						/* @__PURE__ */ g("details", { children: [/* @__PURE__ */ h("summary", {
							className: "cursor-pointer text-sm",
							children: e("aiContent.analysisMeasurements")
						}), /* @__PURE__ */ h("pre", {
							className: "overflow-auto whitespace-pre-wrap rounded bg-muted p-3 text-xs",
							dir: "ltr",
							children: JSON.stringify(T.measurements, null, 2)
						})] }),
						Array.isArray(T.analysis.findings) ? T.analysis.findings.map((t, n) => /* @__PURE__ */ g("div", {
							className: "space-y-1 rounded border p-3 text-sm",
							children: [
								/* @__PURE__ */ h("p", {
									className: "font-semibold",
									children: String(t.issue ?? "")
								}),
								/* @__PURE__ */ g("p", { children: [
									e("aiContent.analysisEvidence"),
									": ",
									String(t.evidence ?? "")
								] }),
								/* @__PURE__ */ g("p", { children: [
									e("aiContent.analysisRecommendation"),
									": ",
									String(t.recommendation ?? "")
								] }),
								/* @__PURE__ */ g("p", {
									className: "text-muted-foreground",
									children: [
										e("aiContent.analysisConfidence"),
										": ",
										String(t.confidence ?? ""),
										" · ",
										e("aiContent.analysisPriority"),
										": ",
										String(t.priority ?? "")
									]
								})
							]
						}, n)) : null,
						Array.isArray(T.analysis.limitations) ? /* @__PURE__ */ h("p", {
							className: "text-muted-foreground text-sm",
							children: T.analysis.limitations.map(String).join(" · ")
						}) : null
					] }) : null
				]
			})] }),
			/* @__PURE__ */ g("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ h(H, {
						asChild: !0,
						variant: "outline",
						size: "sm",
						children: /* @__PURE__ */ h(_, {
							to: "/ai-content/jobs",
							children: e("aiContent.navJobs")
						})
					}),
					/* @__PURE__ */ h(H, {
						asChild: !0,
						variant: "outline",
						size: "sm",
						children: /* @__PURE__ */ h(_, {
							to: "/ai-content/calendar",
							children: e("aiContent.navCalendar")
						})
					}),
					/* @__PURE__ */ h(H, {
						asChild: !0,
						variant: "outline",
						size: "sm",
						children: /* @__PURE__ */ h(_, {
							to: "/ai-content/blog",
							children: e("aiContent.navBlog")
						})
					}),
					/* @__PURE__ */ h(H, {
						asChild: !0,
						variant: "outline",
						size: "sm",
						children: /* @__PURE__ */ h(_, {
							to: "/ai-content/products",
							children: e("aiContent.navProducts")
						})
					}),
					/* @__PURE__ */ h(H, {
						asChild: !0,
						variant: "outline",
						size: "sm",
						children: /* @__PURE__ */ h(_, {
							to: "/ai-content/taxonomies",
							children: e("aiContent.navTaxonomies")
						})
					}),
					/* @__PURE__ */ h(H, {
						asChild: !0,
						variant: "outline",
						size: "sm",
						children: /* @__PURE__ */ h(_, {
							to: "/ai-content/attributes",
							children: e("aiContent.navAttributes")
						})
					}),
					/* @__PURE__ */ h(H, {
						asChild: !0,
						variant: "outline",
						size: "sm",
						children: /* @__PURE__ */ h(_, {
							to: "/ai-content/settings",
							children: e("aiContent.navSettings")
						})
					})
				]
			}),
			s.isPending ? /* @__PURE__ */ h(Ci, { className: "h-32 w-full rounded-xl" }) : /* @__PURE__ */ g("div", {
				className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-5",
				children: [[
					["pending", C?.jobs_pending ?? 0],
					["failed", C?.jobs_failed ?? 0],
					["done", C?.jobs_done ?? 0],
					["calendar", C?.calendar_upcoming ?? 0]
				].map(([t, n]) => /* @__PURE__ */ h(_, {
					to: Xi[String(t)] ?? "/ai-content/jobs",
					className: "block",
					children: /* @__PURE__ */ g(U, {
						className: "h-full transition-colors hover:bg-muted/40",
						children: [/* @__PURE__ */ h(W, {
							className: "pb-2",
							children: /* @__PURE__ */ h(G, {
								className: "text-sm font-medium text-muted-foreground",
								children: e(`aiContent.stat.${t}`)
							})
						}), /* @__PURE__ */ h(K, { children: /* @__PURE__ */ h("div", {
							className: "text-2xl font-semibold",
							children: n
						}) })]
					})
				}, String(t))), /* @__PURE__ */ h(_, {
					to: "/ai-content/jobs",
					className: "block",
					children: /* @__PURE__ */ g(U, {
						className: "h-full transition-colors hover:bg-muted/40",
						children: [/* @__PURE__ */ h(W, {
							className: "pb-2",
							children: /* @__PURE__ */ h(G, {
								className: "text-sm font-medium text-muted-foreground",
								children: e("aiContent.stat.spend")
							})
						}), /* @__PURE__ */ h(K, { children: /* @__PURE__ */ h("div", {
							className: "text-2xl font-semibold",
							children: /* @__PURE__ */ h(Q, {
								amount: C?.jobs_cost_toman ?? 0,
								locale: t.language
							})
						}) })]
					})
				})]
			}),
			/* @__PURE__ */ g(U, { children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.incompleteTitle") }) }), /* @__PURE__ */ g(K, {
				className: "space-y-2",
				children: [/* @__PURE__ */ h("p", {
					className: "text-sm text-muted-foreground",
					children: C?.incomplete_has_more ? e("aiContent.incompleteAtLeast", { count: C?.incomplete_products ?? 0 }) : e("aiContent.incompleteCount", { count: C?.incomplete_products ?? 0 })
				}), (C?.sample_incomplete ?? []).map((e) => /* @__PURE__ */ g("div", {
					className: "flex items-center justify-between gap-2 text-sm",
					children: [/* @__PURE__ */ h(_, {
						className: "underline-offset-2 hover:underline",
						to: `/shop/products/${e.id}`,
						children: e.name
					}), /* @__PURE__ */ h("span", {
						className: "text-muted-foreground",
						children: e.missing.join(", ")
					})]
				}, e.id))]
			})] }),
			/* @__PURE__ */ g(U, { children: [/* @__PURE__ */ g(W, {
				className: "flex flex-row items-center justify-between space-y-0",
				children: [/* @__PURE__ */ h(G, { children: e("aiContent.jobsTitle") }), /* @__PURE__ */ h(H, {
					asChild: !0,
					variant: "ghost",
					size: "sm",
					children: /* @__PURE__ */ h(_, {
						to: "/ai-content/jobs",
						children: e("aiContent.jobsViewAll")
					})
				})]
			}), /* @__PURE__ */ g(K, {
				className: "space-y-2",
				children: [(v.data?.items ?? []).map((e) => /* @__PURE__ */ h(qi, {
					job: e,
					retryPending: y.isPending,
					onRetry: (e) => void y.mutateAsync(e)
				}, e.id)), v.data?.items?.length ? null : /* @__PURE__ */ h("p", {
					className: "text-sm text-muted-foreground",
					children: e("aiContent.noJobs")
				})]
			})] })
		]
	});
}
//#endregion
//#region ../Modules/ai-content-module/client/pages/AiPagesPage.tsx
function Qi() {
	let { t: e } = l(), t = f(), [n, r] = c(""), [i, a] = c(1), [o, s] = c([
		"title",
		"description",
		"focus_keyword"
	]), [m, v] = c({}), y = d({
		queryKey: [
			"ai-content",
			"pages",
			n,
			i
		],
		queryFn: () => Vr(i, n)
	});
	X(y);
	let b = u({
		mutationFn: (e) => Ir({
			type: "page",
			id: e.id,
			page_prompt: m[e.id] ?? y.data?.items.find((t) => t.id === e.id)?.page_prompt ?? "",
			run_now: !1
		}),
		onSuccess: (n) => {
			if (!n?.job_id || n.job_id < 1) {
				p.error(e("aiContent.jobQueueFailed"));
				return;
			}
			p.success(e("aiContent.jobQueued")), t.invalidateQueries({ queryKey: ["ai-content"] });
		},
		onError: (t) => Y(e, t)
	}), x = u({
		mutationFn: (e) => Ir({
			type: "page",
			id: e,
			payload: {
				seo_only: !0,
				fields: o
			}
		}),
		onSuccess: () => {
			p.success(e("aiContent.jobQueued")), t.invalidateQueries({ queryKey: ["ai-content"] });
		},
		onError: (t) => Y(e, t)
	});
	return /* @__PURE__ */ g("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h("h1", {
				className: "text-xl font-semibold tracking-tight",
				children: e("aiContent.pagesTitle")
			}), /* @__PURE__ */ h("p", {
				className: "text-muted-foreground mt-1 text-sm",
				children: e("aiContent.pagesLead")
			})] }),
			y.data?.elementor ? null : /* @__PURE__ */ h("p", {
				className: "text-destructive text-sm",
				children: e("aiContent.elementorRequired")
			}),
			/* @__PURE__ */ h(q, {
				value: n,
				onChange: (e) => {
					r(e.target.value), a(1);
				},
				placeholder: e("aiContent.pagesSearch"),
				className: "max-w-sm"
			}),
			/* @__PURE__ */ h("div", {
				className: "flex flex-wrap gap-3",
				children: [
					"title",
					"description",
					"focus_keyword"
				].map((t) => /* @__PURE__ */ g("label", {
					className: "flex items-center gap-2 text-sm",
					children: [/* @__PURE__ */ h("input", {
						type: "checkbox",
						checked: o.includes(t),
						onChange: (e) => s((n) => e.target.checked ? [...n, t] : n.filter((e) => e !== t))
					}), e(`aiContent.pageSeoField.${t}`)]
				}, t))
			}),
			/* @__PURE__ */ g(U, { children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.pagesList") }) }), /* @__PURE__ */ g(K, {
				className: "space-y-4",
				children: [
					(y.data?.items ?? []).map((t) => /* @__PURE__ */ g("div", {
						className: "space-y-2 border-b py-3 last:border-0",
						children: [/* @__PURE__ */ g("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h(_, {
								className: "font-medium underline-offset-2 hover:underline",
								to: `/pages/${t.id}`,
								children: t.title || `#${t.id}`
							}), /* @__PURE__ */ g("div", {
								className: "text-muted-foreground text-xs",
								children: [t.status, t.has_elementor ? ` · ${e("aiContent.hasElementor")}` : ""]
							})] }), /* @__PURE__ */ g("div", {
								className: "flex gap-2",
								children: [
									/* @__PURE__ */ h(H, {
										size: "sm",
										variant: "outline",
										disabled: x.isPending || !o.length,
										onClick: () => void x.mutateAsync(t.id),
										children: e("aiContent.pageSeoGenerate")
									}),
									t.elementor_url ? /* @__PURE__ */ h(H, {
										size: "sm",
										variant: "ghost",
										asChild: !0,
										children: /* @__PURE__ */ h("a", {
											href: t.elementor_url,
											target: "_blank",
											rel: "noreferrer",
											children: e("pages.actionElementor")
										})
									}) : null,
									/* @__PURE__ */ h(H, {
										size: "sm",
										variant: "outline",
										disabled: b.isPending || !y.data?.elementor,
										onClick: () => void b.mutateAsync(t),
										children: e("aiContent.generate")
									})
								]
							})]
						}), /* @__PURE__ */ h(xi, {
							rows: 2,
							value: m[t.id] ?? t.page_prompt,
							onChange: (e) => v((n) => ({
								...n,
								[t.id]: e.target.value
							})),
							placeholder: e("aiContent.pagePromptPlaceholder")
						})]
					}, t.id)),
					y.data?.items?.length ? null : /* @__PURE__ */ h("p", {
						className: "text-sm text-muted-foreground",
						children: e("aiContent.noPages")
					}),
					/* @__PURE__ */ g("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ h(H, {
								size: "sm",
								variant: "outline",
								disabled: i <= 1,
								onClick: () => a((e) => e - 1),
								children: e("aiContent.previousPage")
							}),
							/* @__PURE__ */ h("span", {
								className: "text-sm",
								children: i
							}),
							/* @__PURE__ */ h(H, {
								size: "sm",
								variant: "outline",
								disabled: i * 50 >= (y.data?.found ?? 0),
								onClick: () => a((e) => e + 1),
								children: e("aiContent.nextPage")
							})
						]
					})
				]
			})] })
		]
	});
}
//#endregion
//#region ../Modules/ai-content-module/client/pages/AiProductsPage.tsx
var $i = [
	"name",
	"english_name",
	"slug",
	"short_description",
	"description",
	"tags",
	"categories",
	"brands",
	"attributes",
	"seo",
	"faqs",
	"ai_review_summary",
	"custom_labels",
	"image_seo"
];
function ea() {
	let { t: e, i18n: t } = l(), n = f(), [r, i] = c([...$i]), [a, o] = c(""), [s, m] = c(0), [v, y] = c(0), [b, x] = c(""), [S, C] = c("20"), [w, T] = c(0), [E, D] = c([]), O = Math.min(200, Math.max(1, Number.parseInt(S, 10) || 1)), k = () => {
		T(0), D([]);
	}, ee = d({
		queryKey: ["ai-content", "product-categories"],
		queryFn: () => J("shop/product-categories?per_page=100&sort=name_asc")
	}), te = d({
		queryKey: ["ai-content", "product-brands"],
		queryFn: () => J("shop/brands?per_page=100&sort=name_asc")
	}), A = d({
		queryKey: [
			"ai-content",
			"incomplete",
			O,
			s,
			v,
			b,
			a,
			w
		],
		queryFn: () => Hr(O, {
			category: s,
			brand: v,
			stock: b,
			search: a.trim(),
			cursor: w
		})
	});
	X(A);
	let ne = d({
		queryKey: ["ai-content", "cost-estimate"],
		queryFn: () => Dr()
	});
	X(ne);
	let re = u({
		mutationFn: () => Ur((A.data?.items ?? []).map((e) => e.id), r),
		onSuccess: (t) => {
			p.success(e("aiContent.batchQueued", { count: t.count })), n.invalidateQueries({ queryKey: ["ai-content"] });
		},
		onError: (t) => Y(e, t)
	}), ie = u({
		mutationFn: (e) => Ir({
			type: "product",
			id: e,
			sync: !1,
			payload: { fields: r }
		}),
		onSuccess: (t) => {
			if (!t?.job_id || t.job_id < 1) {
				p.error(e("aiContent.jobQueueFailed"));
				return;
			}
			p.success(e("aiContent.jobQueued")), n.invalidateQueries({ queryKey: ["ai-content"] });
		},
		onError: (t) => Y(e, t)
	}), j = u({
		mutationFn: (e) => si("title", [e]),
		onSuccess: () => {
			p.success(e("aiContent.jobQueued")), n.invalidateQueries({ queryKey: ["ai-content"] });
		},
		onError: (t) => Y(e, t)
	}), ae = A.data?.items?.length ?? 0, M = ne.data?.entities.product?.cost_toman.mid ?? 0;
	return /* @__PURE__ */ g("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ g("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ h(H, {
						size: "sm",
						onClick: () => {
							r.includes("image_seo") && !window.confirm(e("aiContent.imageSeoSharedConfirm")) || re.mutateAsync();
						},
						disabled: re.isPending || A.isFetching || A.isError || !r.length || !A.data?.items?.length,
						children: e("aiContent.fillIncomplete")
					}),
					/* @__PURE__ */ h("span", {
						className: "text-muted-foreground text-xs",
						children: e("aiContent.batchAllFieldsHint")
					}),
					A.isSuccess && !A.isFetching ? /* @__PURE__ */ h("span", {
						className: "text-muted-foreground text-xs",
						children: e("aiContent.batchReady", { count: ae })
					}) : null,
					/* @__PURE__ */ h(_, {
						className: "text-sm underline",
						to: "/ai-content/titles",
						children: e("aiContent.titlesPageTitle")
					}),
					ae > 0 && M > 0 ? /* @__PURE__ */ g("p", {
						className: "text-muted-foreground text-sm",
						children: [
							e("aiContent.costBatchHint", { count: ae }),
							" ",
							/* @__PURE__ */ h(Q, {
								amount: M,
								locale: t.language
							}),
							" × ",
							ae,
							" ≈ ",
							/* @__PURE__ */ h(Q, {
								amount: M * ae,
								locale: t.language
							})
						]
					}) : null
				]
			}),
			/* @__PURE__ */ g(U, { children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.selectProductFields") }) }), /* @__PURE__ */ g(K, {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ g("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ h(H, {
							type: "button",
							size: "sm",
							variant: "outline",
							onClick: () => i([...$i]),
							children: e("aiContent.selectAllFields")
						}), /* @__PURE__ */ h(H, {
							type: "button",
							size: "sm",
							variant: "outline",
							onClick: () => i([]),
							children: e("aiContent.clearFields")
						})]
					}),
					/* @__PURE__ */ h("div", {
						className: "flex flex-wrap gap-3",
						children: $i.map((t) => /* @__PURE__ */ g("label", {
							className: "flex items-center gap-2 text-sm",
							children: [/* @__PURE__ */ h("input", {
								type: "checkbox",
								checked: r.includes(t),
								onChange: (e) => i((n) => e.target.checked ? [...n, t] : n.filter((e) => e !== t))
							}), e(`aiContent.field.${t}`)]
						}, t))
					}),
					/* @__PURE__ */ h("p", {
						className: "text-muted-foreground text-xs",
						children: e("aiContent.imageSeoSharedHint")
					}),
					/* @__PURE__ */ g("div", {
						className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
						children: [
							/* @__PURE__ */ h(q, {
								value: a,
								onChange: (e) => {
									o(e.target.value), k();
								},
								placeholder: e("aiContent.productSearchPlaceholder"),
								"aria-label": e("aiContent.productSearchPlaceholder")
							}),
							/* @__PURE__ */ g("select", {
								"aria-label": e("aiContent.filterCategory"),
								className: "h-9 rounded-md border bg-background px-2 text-sm",
								value: s,
								onChange: (e) => {
									m(Number(e.target.value)), k();
								},
								children: [/* @__PURE__ */ h("option", {
									value: 0,
									children: e("aiContent.allCategories")
								}), (ee.data?.items ?? []).map((e) => /* @__PURE__ */ h("option", {
									value: e.id,
									children: e.name
								}, e.id))]
							}),
							/* @__PURE__ */ g("select", {
								"aria-label": e("aiContent.filterBrand"),
								className: "h-9 rounded-md border bg-background px-2 text-sm",
								value: v,
								onChange: (e) => {
									y(Number(e.target.value)), k();
								},
								children: [/* @__PURE__ */ h("option", {
									value: 0,
									children: e("aiContent.allBrands")
								}), (te.data?.items ?? []).map((e) => /* @__PURE__ */ h("option", {
									value: e.id,
									children: e.name
								}, e.id))]
							}),
							/* @__PURE__ */ g("select", {
								"aria-label": e("aiContent.filterStock"),
								className: "h-9 rounded-md border bg-background px-2 text-sm",
								value: b,
								onChange: (e) => {
									x(e.target.value), k();
								},
								children: [
									/* @__PURE__ */ h("option", {
										value: "",
										children: e("aiContent.allStock")
									}),
									/* @__PURE__ */ h("option", {
										value: "instock",
										children: e("aiContent.stockIn")
									}),
									/* @__PURE__ */ h("option", {
										value: "outofstock",
										children: e("aiContent.stockOut")
									}),
									/* @__PURE__ */ h("option", {
										value: "onbackorder",
										children: e("aiContent.stockBackorder")
									})
								]
							}),
							/* @__PURE__ */ g("label", {
								className: "space-y-1 text-sm",
								children: [e("aiContent.queueLimit"), /* @__PURE__ */ h(q, {
									type: "number",
									min: 1,
									max: 200,
									value: S,
									onChange: (e) => {
										C(e.target.value), k();
									},
									onBlur: () => C(String(O))
								})]
							})
						]
					}),
					ee.isError || te.isError ? /* @__PURE__ */ h("p", {
						role: "alert",
						className: "text-destructive text-sm",
						children: e("aiContent.filtersFailed")
					}) : null
				]
			})] }),
			/* @__PURE__ */ g(U, { children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.incompleteTitle") }) }), /* @__PURE__ */ g(K, {
				className: "space-y-2",
				children: [
					(A.data?.items ?? []).map((t) => /* @__PURE__ */ g("div", {
						className: "flex flex-wrap items-center justify-between gap-2 border-b py-2 text-sm last:border-0",
						children: [/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h(_, {
							className: "font-medium underline-offset-2 hover:underline",
							to: `/shop/products/${t.id}`,
							children: t.name
						}), /* @__PURE__ */ h("div", {
							className: "text-muted-foreground",
							children: t.missing.map((t) => e(`aiContent.field.${t}`)).join("، ")
						})] }), /* @__PURE__ */ g("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ h(H, {
									size: "sm",
									variant: "outline",
									disabled: ie.isPending || !r.length,
									onClick: () => {
										r.includes("image_seo") && !window.confirm(e("aiContent.imageSeoSharedConfirm")) || ie.mutateAsync(t.id);
									},
									children: e("aiContent.generate")
								}),
								/* @__PURE__ */ h(H, {
									size: "sm",
									variant: "ghost",
									disabled: j.isPending,
									onClick: () => void j.mutateAsync(t.id),
									children: e("aiContent.titleSuggestOne")
								}),
								/* @__PURE__ */ h("a", {
									className: "inline-flex items-center rounded-md px-3 py-1 text-sm underline",
									href: `https://torob.com/search/?query=${encodeURIComponent(t.name)}`,
									target: "_blank",
									rel: "noopener noreferrer",
									children: e("aiContent.searchTorob")
								})
							]
						})]
					}, t.id)),
					A.isFetching ? /* @__PURE__ */ h("p", {
						className: "text-muted-foreground text-sm",
						children: e("aiContent.incompleteLoading")
					}) : null,
					A.isError ? /* @__PURE__ */ g("p", {
						role: "alert",
						className: "text-destructive text-sm",
						children: [
							e("aiContent.incompleteError"),
							" ",
							/* @__PURE__ */ h("button", {
								type: "button",
								className: "underline",
								onClick: () => void A.refetch(),
								children: e("common.retry")
							})
						]
					}) : null,
					A.isSuccess && !A.isFetching && !A.data.criteria.length ? /* @__PURE__ */ h("p", {
						className: "text-sm text-muted-foreground",
						children: e("aiContent.noCriteria")
					}) : null,
					A.isSuccess && !A.isFetching && A.data.criteria.length > 0 && !A.data.items.length ? /* @__PURE__ */ h("p", {
						className: "text-sm text-muted-foreground",
						children: A.data.has_more ? e("aiContent.noIncompleteContinue") : e("aiContent.noIncompleteFiltered")
					}) : null,
					/* @__PURE__ */ g("div", {
						className: "flex gap-2 pt-2",
						children: [/* @__PURE__ */ h(H, {
							size: "sm",
							variant: "outline",
							disabled: !E.length || A.isFetching,
							onClick: () => {
								T(E[E.length - 1]), D((e) => e.slice(0, -1));
							},
							children: e("aiContent.previousPage")
						}), /* @__PURE__ */ h(H, {
							size: "sm",
							variant: "outline",
							disabled: !A.data?.has_more || A.isFetching,
							onClick: () => {
								D((e) => [...e, w]), T(A.data?.next_cursor ?? w);
							},
							children: e("aiContent.nextPage")
						})]
					})
				]
			})] })
		]
	});
}
//#endregion
//#region src/components/ui/switch.tsx
function $({ className: e, size: t = "default", ...n }) {
	return /* @__PURE__ */ h(it, {
		"data-slot": "switch",
		"data-size": t,
		className: V("peer group/switch inline-flex shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-[1.15rem] data-[size=default]:w-8 data-[size=sm]:h-3.5 data-[size=sm]:w-6 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input dark:data-[state=unchecked]:bg-input/80", e),
		...n,
		dir: "ltr",
		children: /* @__PURE__ */ h(at, {
			"data-slot": "switch-thumb",
			className: V("pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0 dark:data-[state=checked]:bg-primary-foreground dark:data-[state=unchecked]:bg-foreground")
		})
	});
}
//#endregion
//#region ../Modules/ai-content-module/client/components/AiCostCard.tsx
var ta = [
	"gpt-5.6-luna",
	"gpt-5.6-terra",
	"gpt-5.6-sol"
];
function na({ estimate: e, draft: t, onPickModel: n, onUsdToToman: r, onRate: i }) {
	let { t: a, i18n: o } = l(), s = o.language, c = e?.models ?? [], u = (t.gapgpt_model || e?.current.model || "").toLowerCase(), d = c.filter((e) => ta.includes(e.id) || e.id === u || e.selected), f = c.filter((e) => !d.some((t) => t.id === e.id)), p = e?.entities.product, m = e?.entities.product_brand, _ = e?.entities.product_cat, v = e?.entities.blog;
	return /* @__PURE__ */ g("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ h("p", {
				className: "text-muted-foreground text-sm",
				children: a("aiContent.costLead")
			}),
			e ? null : /* @__PURE__ */ h("p", {
				className: "text-muted-foreground text-sm",
				children: a("common.loading")
			}),
			p ? /* @__PURE__ */ g("div", {
				className: "grid gap-2 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ h(ra, {
						locale: s,
						label: a("aiContent.settingsProduct"),
						mid: p.cost_toman.mid,
						hi: p.cost_toman.hi,
						source: p.source
					}),
					/* @__PURE__ */ h(ra, {
						locale: s,
						label: a("aiContent.settingsBrand"),
						mid: m?.cost_toman.mid ?? 0,
						hi: m?.cost_toman.hi ?? 0,
						source: m?.source ?? ""
					}),
					/* @__PURE__ */ h(ra, {
						locale: s,
						label: a("aiContent.settingsProductCat"),
						mid: _?.cost_toman.mid ?? 0,
						hi: _?.cost_toman.hi ?? 0,
						source: _?.source ?? ""
					}),
					/* @__PURE__ */ h(ra, {
						locale: s,
						label: a("aiContent.settingsBlog"),
						mid: v?.cost_toman.mid ?? 0,
						hi: v?.cost_toman.hi ?? 0,
						source: v?.source ?? ""
					})
				]
			}) : null,
			/* @__PURE__ */ h("div", {
				className: "overflow-x-auto rounded-lg border",
				children: /* @__PURE__ */ g("table", {
					className: "w-full min-w-[720px] text-sm",
					children: [/* @__PURE__ */ h("thead", {
						className: "bg-muted/40 text-muted-foreground text-xs",
						children: /* @__PURE__ */ g("tr", { children: [
							/* @__PURE__ */ h("th", {
								className: "px-3 py-2 text-start font-medium",
								children: a("aiContent.costModel")
							}),
							/* @__PURE__ */ h("th", {
								className: "px-3 py-2 text-start font-medium",
								children: a("aiContent.costIn")
							}),
							/* @__PURE__ */ h("th", {
								className: "px-3 py-2 text-start font-medium",
								children: a("aiContent.costOut")
							}),
							/* @__PURE__ */ h("th", {
								className: "px-3 py-2 text-start font-medium",
								children: a("aiContent.settingsProduct")
							}),
							/* @__PURE__ */ h("th", {
								className: "px-3 py-2 text-start font-medium",
								children: a("aiContent.settingsBrand")
							}),
							/* @__PURE__ */ h("th", {
								className: "px-3 py-2 text-start font-medium",
								children: a("aiContent.settingsProductCat")
							}),
							/* @__PURE__ */ h("th", {
								className: "px-3 py-2 text-start font-medium",
								children: a("aiContent.settingsBlog")
							})
						] })
					}), /* @__PURE__ */ h("tbody", { children: d.map((e) => /* @__PURE__ */ h(ia, {
						model: e,
						selected: e.id === u,
						locale: s,
						onPick: n
					}, e.id)) })]
				})
			}),
			f.length ? /* @__PURE__ */ g("details", {
				className: "rounded-lg border p-3",
				children: [/* @__PURE__ */ h("summary", {
					className: "cursor-pointer text-sm font-medium",
					children: a("aiContent.costMoreModels")
				}), /* @__PURE__ */ h("div", {
					className: "mt-3 overflow-x-auto",
					children: /* @__PURE__ */ h("table", {
						className: "w-full min-w-[720px] text-sm",
						children: /* @__PURE__ */ h("tbody", { children: f.slice(0, 20).map((e) => /* @__PURE__ */ h(ia, {
							model: e,
							selected: e.id === u,
							locale: s,
							onPick: n
						}, e.id)) })
					})
				})]
			}) : null,
			/* @__PURE__ */ g("p", {
				className: "text-muted-foreground text-xs",
				children: [
					a("aiContent.costDisclaimer", { date: e?.rates_updated_at ?? "" }),
					" ",
					/* @__PURE__ */ h("a", {
						className: "underline-offset-2 hover:underline",
						href: e?.pricing_url,
						target: "_blank",
						rel: "noreferrer",
						children: a("aiContent.costPricingLink")
					})
				]
			}),
			/* @__PURE__ */ g("details", {
				className: "rounded-lg border p-3",
				children: [
					/* @__PURE__ */ h("summary", {
						className: "cursor-pointer text-sm font-medium",
						children: a("aiContent.costEditRates")
					}),
					/* @__PURE__ */ h("div", {
						className: "mt-3 grid gap-3 md:grid-cols-2",
						children: /* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ h(Z, { children: a("aiContent.costUsdToToman") }),
								/* @__PURE__ */ h(q, {
									type: "number",
									min: 1e3,
									value: t.usd_to_toman ?? e?.usd_to_toman ?? 1e5,
									onChange: (e) => r(Number(e.target.value))
								}),
								/* @__PURE__ */ h("p", {
									className: "text-muted-foreground text-xs",
									children: a("aiContent.costUsdToTomanHint")
								})
							]
						})
					}),
					/* @__PURE__ */ h("div", {
						className: "mt-3 space-y-2",
						children: d.slice(0, 6).map((e) => {
							let n = t.gapgpt_rates?.[e.id];
							return /* @__PURE__ */ g("div", {
								className: "grid grid-cols-[1fr_auto_auto] items-center gap-2 text-sm",
								children: [
									/* @__PURE__ */ h("span", {
										className: "truncate font-medium",
										children: e.id
									}),
									/* @__PURE__ */ h(q, {
										className: "w-28",
										type: "number",
										min: 0,
										value: n?.in_per_1m ?? Math.round(e.in_per_1m),
										onChange: (t) => i(e.id, "in_per_1m", Number(t.target.value)),
										"aria-label": a("aiContent.costIn")
									}),
									/* @__PURE__ */ h(q, {
										className: "w-28",
										type: "number",
										min: 0,
										value: n?.out_per_1m ?? Math.round(e.out_per_1m),
										onChange: (t) => i(e.id, "out_per_1m", Number(t.target.value)),
										"aria-label": a("aiContent.costOut")
									})
								]
							}, e.id);
						})
					})
				]
			})
		]
	});
}
function ra({ label: e, mid: t, hi: n, locale: r, source: i }) {
	let { t: a } = l();
	return /* @__PURE__ */ g("div", {
		className: "rounded-lg border p-3",
		children: [
			/* @__PURE__ */ h("div", {
				className: "text-muted-foreground text-xs",
				children: e
			}),
			/* @__PURE__ */ h("div", {
				className: "mt-1 text-lg font-semibold",
				children: /* @__PURE__ */ h(Q, {
					amount: t,
					locale: r
				})
			}),
			/* @__PURE__ */ g("div", {
				className: "text-muted-foreground text-xs",
				children: [
					a("aiContent.costUpTo"),
					" ",
					/* @__PURE__ */ h(Q, {
						amount: n,
						locale: r
					}),
					i === "jobs" ? ` · ${a("aiContent.costFromJobs")}` : ""
				]
			})
		]
	});
}
function ia({ model: e, selected: t, locale: n, onPick: r }) {
	return /* @__PURE__ */ g("tr", {
		className: `cursor-pointer border-t hover:bg-muted/50 ${t ? "bg-primary/10" : ""}`,
		onClick: () => r(e.id),
		children: [
			/* @__PURE__ */ g("td", {
				className: "px-3 py-2 font-medium",
				children: [e.id, t ? " ✓" : ""]
			}),
			/* @__PURE__ */ h("td", {
				className: "px-3 py-2",
				children: /* @__PURE__ */ h(Q, {
					amount: e.in_per_1m,
					locale: n
				})
			}),
			/* @__PURE__ */ h("td", {
				className: "px-3 py-2",
				children: /* @__PURE__ */ h(Q, {
					amount: e.out_per_1m,
					locale: n
				})
			}),
			/* @__PURE__ */ h("td", {
				className: "px-3 py-2",
				children: /* @__PURE__ */ h(Q, {
					amount: e.costs.product ?? 0,
					locale: n
				})
			}),
			/* @__PURE__ */ h("td", {
				className: "px-3 py-2",
				children: /* @__PURE__ */ h(Q, {
					amount: e.costs.product_brand ?? 0,
					locale: n
				})
			}),
			/* @__PURE__ */ h("td", {
				className: "px-3 py-2",
				children: /* @__PURE__ */ h(Q, {
					amount: e.costs.product_cat ?? 0,
					locale: n
				})
			}),
			/* @__PURE__ */ h("td", {
				className: "px-3 py-2",
				children: /* @__PURE__ */ h(Q, {
					amount: e.costs.blog ?? 0,
					locale: n
				})
			})
		]
	});
}
//#endregion
//#region ../Modules/ai-content-module/client/pages/AiSettingsPage.tsx
var aa = [
	{
		id: "product",
		doKey: "do_product",
		promptKey: "prompt_product",
		titleKey: "aiContent.settingsProductIshop",
		navKey: "aiContent.settingsProduct",
		fields: [
			"name",
			"slug",
			"english_name",
			"short_description",
			"description",
			"ai_review_summary",
			"faqs",
			"custom_labels",
			"attributes",
			"tags",
			"seo"
		]
	},
	{
		id: "coffee",
		doKey: "do_coffee",
		promptKey: "prompt_coffee",
		titleKey: "aiContent.settingsCoffee",
		navKey: "aiContent.settingsCoffee",
		fields: [
			"blend_arabica",
			"blend_robusta",
			"acidity",
			"caffeine_mg",
			"bitterness",
			"sweetness",
			"body",
			"origin_ids",
			"visible"
		]
	},
	{
		id: "product_cat",
		doKey: "do_product_cat",
		promptKey: "prompt_product_cat",
		titleKey: "aiContent.settingsProductCat",
		navKey: "aiContent.settingsProductCat",
		fields: ["description", "seo"]
	},
	{
		id: "product_brand",
		doKey: "do_product_brand",
		promptKey: "prompt_product_brand",
		titleKey: "aiContent.settingsBrand",
		navKey: "aiContent.settingsBrand",
		fields: ["description", "seo"]
	},
	{
		id: "blog",
		doKey: "do_blog",
		promptKey: "prompt_blog",
		titleKey: "aiContent.settingsBlog",
		navKey: "aiContent.settingsBlog",
		fields: [
			"title",
			"slug",
			"excerpt",
			"content",
			"tags",
			"seo"
		]
	},
	{
		id: "blog_cat",
		doKey: "do_blog_cat",
		promptKey: "prompt_blog_cat",
		titleKey: "aiContent.settingsBlogCat",
		navKey: "aiContent.settingsBlogCat",
		fields: ["description", "seo"]
	},
	{
		id: "page",
		doKey: "do_page",
		promptKey: "prompt_page",
		titleKey: "aiContent.settingsPageEntity",
		navKey: "aiContent.settingsPageEntity",
		fields: [
			"title",
			"slug",
			"excerpt",
			"content",
			"seo"
		]
	}
], oa = [
	"professional",
	"friendly",
	"expert",
	"educational",
	"sales",
	"storytelling",
	"luxury",
	"casual",
	"enthusiastic"
], sa = {
	short_description: ["paragraphs", "words"],
	description: ["words", "paragraphs"],
	ai_review_summary: ["words", "paragraphs"],
	faqs: ["count"],
	custom_labels: ["count"],
	excerpt: ["paragraphs", "words"],
	content: ["words", "paragraphs"]
};
function ca() {
	let { t: e } = l(), t = f(), [n, r] = c(null), i = d({
		queryKey: ["ai-content", "settings"],
		queryFn: Tr
	});
	X(i);
	let s = !!i.data?.has_gapgpt_key, _ = d({
		queryKey: ["ai-content", "gapgpt-models"],
		queryFn: () => Or(!1),
		enabled: s
	});
	X(_), a(() => {
		i.data && r({
			...i.data,
			grok_api_key: "",
			gemini_api_key: "",
			openai_api_key: "",
			gapgpt_api_key: ""
		});
	}, [i.data]);
	let v = u({
		mutationFn: () => Er(n ?? {}),
		onSuccess: async (n) => {
			p.success(e("common.saved")), r({
				...n,
				grok_api_key: "",
				gemini_api_key: "",
				openai_api_key: "",
				gapgpt_api_key: ""
			}), await t.invalidateQueries({ queryKey: ["ai-content", "settings"] }), await t.invalidateQueries({ queryKey: ["ai-content", "gapgpt-models"] });
		},
		onError: (t) => Y(e, t)
	}), y = u({
		mutationFn: () => Or(!0),
		onSuccess: (n) => {
			t.setQueryData(["ai-content", "gapgpt-models"], n), p.success(e("aiContent.gapgptRefreshModels"));
		},
		onError: (t) => Y(e, t)
	}), b = o(() => {
		let e = (_.data?.models ?? []).map((e) => e.id).filter(Boolean), t = (n?.gapgpt_model || "").trim();
		return t && !e.includes(t) && e.unshift(t), e;
	}, [_.data, n?.gapgpt_model]), x = d({
		queryKey: [
			"ai-content",
			"cost-estimate",
			n?.gapgpt_model,
			n?.default_provider,
			n?.usd_to_toman,
			n?.gapgpt_rates,
			n?.fields,
			n?.do_coffee,
			n?.language
		],
		queryFn: () => Dr({
			gapgpt_model: n?.gapgpt_model,
			default_provider: n?.default_provider,
			usd_to_toman: n?.usd_to_toman,
			gapgpt_rates: n?.gapgpt_rates,
			fields: n?.fields,
			do_coffee: n?.do_coffee,
			language: n?.language,
			prompt_system: n?.prompt_system
		}),
		enabled: !!n
	});
	X(x);
	let S = d({
		queryKey: ["ai-content", "design-memory"],
		queryFn: Lr
	});
	X(S);
	let C = u({
		mutationFn: zr,
		onSuccess: (n) => {
			t.setQueryData(["ai-content", "design-memory"], n), p.success(e("aiContent.designExtracted"));
		},
		onError: (t) => Y(e, t)
	}), w = u({
		mutationFn: Br,
		onSuccess: (n) => {
			t.setQueryData(["ai-content", "design-memory"], n), p.success(e("aiContent.designReset"));
		},
		onError: (t) => Y(e, t)
	}), T = u({
		mutationFn: () => Rr({
			locked: !1,
			force: !0
		}),
		onSuccess: (n) => {
			t.setQueryData(["ai-content", "design-memory"], n), p.success(e("common.saved"));
		},
		onError: (t) => Y(e, t)
	}), E = o(() => aa.filter((e) => e.id !== "coffee" || !!n?.coffee_module), [n?.coffee_module]), D = o(() => [
		{
			id: "providers",
			label: e("aiContent.settingsProviders")
		},
		{
			id: "cost",
			label: e("aiContent.settingsCost")
		},
		{
			id: "site",
			label: e("aiContent.settingsProfile")
		},
		{
			id: "design",
			label: e("aiContent.settingsDesign")
		},
		{
			id: "blog-image",
			label: e("aiContent.settingsBlogImage")
		},
		{
			id: "tones",
			label: e("aiContent.settingsTones")
		},
		{
			id: "system",
			label: e("aiContent.settingsSystemPrompt")
		},
		...E.map((t) => ({
			id: t.id,
			label: e(t.navKey)
		})),
		{
			id: "automation",
			label: e("aiContent.settingsAutomation")
		}
	], [E, e]);
	if (!n) return /* @__PURE__ */ h("div", {
		className: "text-sm text-muted-foreground",
		children: e("common.loading")
	});
	let O = (e, t) => {
		r((n) => ({
			...n ?? {},
			[e]: t
		}));
	}, k = (e, t, n) => {
		r((r) => {
			let i = { ...r?.fields ?? {} }, a = i[e]?.[t] ?? {
				enabled: !0,
				length: 0,
				unit: "words"
			};
			return i[e] = {
				...i[e] ?? {},
				[t]: {
					...a,
					...n
				}
			}, {
				...r ?? {},
				fields: i
			};
		});
	};
	return /* @__PURE__ */ g("div", {
		className: "relative space-y-4 pb-20",
		children: [
			/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h("h1", {
				className: "text-xl font-semibold tracking-tight",
				children: e("aiContent.settingsPageTitle")
			}), /* @__PURE__ */ h("p", {
				className: "text-muted-foreground mt-1 text-sm",
				children: e("aiContent.settingsPageLead")
			})] }),
			/* @__PURE__ */ h("nav", {
				className: "bg-background/95 sticky top-0 z-20 -mx-1 flex flex-wrap gap-1 border-b py-2 backdrop-blur",
				children: D.map((e) => /* @__PURE__ */ h("a", {
					href: `#ai-sec-${e.id}`,
					className: "hover:bg-muted rounded-md px-2.5 py-1.5 text-xs font-medium",
					children: e.label
				}, e.id))
			}),
			/* @__PURE__ */ g(U, {
				id: "ai-sec-providers",
				children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.settingsProviders") }) }), /* @__PURE__ */ g(K, {
					className: "grid gap-3 md:grid-cols-2",
					children: [
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.defaultProvider") }), /* @__PURE__ */ g("select", {
								className: "flex h-9 w-full rounded-md border bg-background px-3 text-sm",
								value: n.default_provider ?? "grok",
								onChange: (e) => O("default_provider", e.target.value),
								children: [
									/* @__PURE__ */ h("option", {
										value: "grok",
										children: "Grok"
									}),
									/* @__PURE__ */ h("option", {
										value: "gemini",
										children: "Gemini"
									}),
									/* @__PURE__ */ h("option", {
										value: "openai",
										children: "ChatGPT"
									}),
									/* @__PURE__ */ h("option", {
										value: "gapgpt",
										children: e("aiContent.gapgpt")
									})
								]
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1 md:col-span-2",
							children: [/* @__PURE__ */ g(Z, { children: ["Grok API key ", n.has_grok_key ? `(${n.grok_api_key_masked})` : ""] }), /* @__PURE__ */ h(q, {
								type: "password",
								value: n.grok_api_key ?? "",
								onChange: (e) => O("grok_api_key", e.target.value),
								placeholder: e("aiContent.leaveBlankKeep")
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1 md:col-span-2",
							children: [/* @__PURE__ */ g(Z, { children: ["Gemini API key ", n.has_gemini_key ? `(${n.gemini_api_key_masked})` : ""] }), /* @__PURE__ */ h(q, {
								type: "password",
								value: n.gemini_api_key ?? "",
								onChange: (e) => O("gemini_api_key", e.target.value),
								placeholder: e("aiContent.leaveBlankKeep")
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1 md:col-span-2",
							children: [/* @__PURE__ */ g(Z, { children: ["OpenAI API key ", n.has_openai_key ? `(${n.openai_api_key_masked})` : ""] }), /* @__PURE__ */ h(q, {
								type: "password",
								value: n.openai_api_key ?? "",
								onChange: (e) => O("openai_api_key", e.target.value),
								placeholder: e("aiContent.leaveBlankKeep")
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1 md:col-span-2",
							children: [/* @__PURE__ */ g(Z, { children: [
								e("aiContent.gapgptKey"),
								" ",
								n.has_gapgpt_key ? `(${n.gapgpt_api_key_masked})` : ""
							] }), /* @__PURE__ */ h(q, {
								type: "password",
								value: n.gapgpt_api_key ?? "",
								onChange: (e) => O("gapgpt_api_key", e.target.value),
								placeholder: e("aiContent.leaveBlankKeep")
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: "Grok model" }), /* @__PURE__ */ h(q, {
								value: n.grok_model ?? "",
								onChange: (e) => O("grok_model", e.target.value)
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: "Gemini model" }), /* @__PURE__ */ h(q, {
								value: n.gemini_model ?? "",
								onChange: (e) => O("gemini_model", e.target.value)
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: "OpenAI model" }), /* @__PURE__ */ h(q, {
								value: n.openai_model ?? "",
								onChange: (e) => O("openai_model", e.target.value)
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1 md:col-span-2",
							children: [
								/* @__PURE__ */ h(Z, { children: e("aiContent.gapgptModel") }),
								/* @__PURE__ */ g("div", {
									className: "flex flex-col gap-2 sm:flex-row",
									children: [/* @__PURE__ */ h("select", {
										className: "flex h-9 w-full rounded-md border bg-background px-3 text-sm disabled:opacity-60",
										value: n.gapgpt_model ?? "",
										disabled: !s || _.isLoading,
										onChange: (e) => O("gapgpt_model", e.target.value),
										children: b.length === 0 ? /* @__PURE__ */ h("option", {
											value: n.gapgpt_model ?? "",
											children: n.gapgpt_model || "—"
										}) : b.map((e) => /* @__PURE__ */ h("option", {
											value: e,
											children: e
										}, e))
									}), /* @__PURE__ */ h(H, {
										type: "button",
										variant: "outline",
										disabled: !s || y.isPending || _.isFetching,
										onClick: () => void y.mutateAsync(),
										children: e("aiContent.gapgptRefreshModels")
									})]
								}),
								s ? _.isFetched && b.length === 0 ? /* @__PURE__ */ h("p", {
									className: "text-muted-foreground text-xs",
									children: e("aiContent.gapgptNoModels")
								}) : null : /* @__PURE__ */ h("p", {
									className: "text-muted-foreground text-xs",
									children: e("aiContent.gapgptSaveKeyFirst")
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ g(U, {
				id: "ai-sec-cost",
				children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.settingsCost") }) }), /* @__PURE__ */ h(K, { children: /* @__PURE__ */ h(na, {
					estimate: x.data,
					draft: n,
					onPickModel: (e) => {
						O("gapgpt_model", e), O("default_provider", "gapgpt");
					},
					onUsdToToman: (e) => O("usd_to_toman", e),
					onRate: (e, t, r) => {
						let i = n.gapgpt_rates ?? {}, a = i[e] ?? {
							in_per_1m: x.data?.models.find((t) => t.id === e)?.in_per_1m ?? 0,
							out_per_1m: x.data?.models.find((t) => t.id === e)?.out_per_1m ?? 0
						};
						O("gapgpt_rates", {
							...i,
							[e]: {
								...a,
								[t]: r
							}
						});
					}
				}) })]
			}),
			/* @__PURE__ */ g(U, {
				id: "ai-sec-site",
				children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.settingsProfile") }) }), /* @__PURE__ */ g(K, {
					className: "grid gap-3 md:grid-cols-2",
					children: [
						/* @__PURE__ */ g("div", {
							className: "space-y-1 md:col-span-2",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.siteName") }), /* @__PURE__ */ h(q, {
								value: n.site_name ?? "",
								onChange: (e) => O("site_name", e.target.value)
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1 md:col-span-2",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.siteTopic") }), /* @__PURE__ */ h(xi, {
								rows: 2,
								value: n.site_topic ?? "",
								onChange: (e) => O("site_topic", e.target.value)
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1 md:col-span-2",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.siteDescription") }), /* @__PURE__ */ h(xi, {
								rows: 4,
								value: n.site_description ?? "",
								onChange: (e) => O("site_description", e.target.value),
								placeholder: e("aiContent.siteDescriptionHint")
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.language") }), /* @__PURE__ */ g("select", {
								className: "flex h-9 w-full rounded-md border bg-background px-3 text-sm",
								value: n.language ?? "fa",
								onChange: (e) => O("language", e.target.value),
								children: [/* @__PURE__ */ h("option", {
									value: "fa",
									children: e("aiContent.lang.fa")
								}), /* @__PURE__ */ h("option", {
									value: "en",
									children: e("aiContent.lang.en")
								})]
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-2 md:col-span-2",
							children: [
								/* @__PURE__ */ g("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ h(Z, { children: e("aiContent.temperature") }), /* @__PURE__ */ h("span", {
										className: "text-muted-foreground text-sm tabular-nums",
										children: Number(n.temperature ?? .55).toFixed(2)
									})]
								}),
								/* @__PURE__ */ h("input", {
									type: "range",
									min: 0,
									max: 2,
									step: .05,
									value: n.temperature ?? .55,
									onChange: (e) => O("temperature", Number(e.target.value)),
									className: "w-full accent-primary"
								}),
								/* @__PURE__ */ h("p", {
									className: "text-muted-foreground text-xs",
									children: e("aiContent.temperatureHint")
								})
							]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ h(Z, { children: e("aiContent.maxTokens") }),
								/* @__PURE__ */ h(q, {
									type: "number",
									min: 0,
									value: n.max_tokens ?? 0,
									onChange: (e) => O("max_tokens", Number(e.target.value))
								}),
								/* @__PURE__ */ h("p", {
									className: "text-muted-foreground text-xs",
									children: e("aiContent.maxTokensHint")
								})
							]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.seoSep") }), /* @__PURE__ */ h(q, {
								value: n.seo_sep ?? " - ",
								onChange: (e) => O("seo_sep", e.target.value)
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "flex items-center gap-2 pt-6",
							children: [/* @__PURE__ */ h(Vn, {
								checked: !!n.require_site_name,
								onCheckedChange: (e) => O("require_site_name", !!e),
								id: "require_site_name"
							}), /* @__PURE__ */ h(Z, {
								htmlFor: "require_site_name",
								children: e("aiContent.requireSiteName")
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "flex items-center justify-between gap-3 rounded-md border px-3 py-2 md:col-span-2",
							children: [/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h(Z, {
								htmlFor: "web_research",
								children: e("aiContent.webResearch")
							}), /* @__PURE__ */ h("p", {
								className: "text-muted-foreground text-xs",
								children: e("aiContent.webResearchHint")
							})] }), /* @__PURE__ */ h($, {
								id: "web_research",
								checked: n.web_research !== !1,
								onCheckedChange: (e) => O("web_research", !!e)
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "flex items-center justify-between gap-3 rounded-md border px-3 py-2 md:col-span-2",
							children: [/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h(Z, {
								htmlFor: "review_emojis",
								children: e("aiContent.reviewEmojis")
							}), /* @__PURE__ */ h("p", {
								className: "text-muted-foreground text-xs",
								children: e("aiContent.reviewEmojisHint")
							})] }), /* @__PURE__ */ h($, {
								id: "review_emojis",
								checked: !!n.review_emojis,
								onCheckedChange: (e) => O("review_emojis", !!e)
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.internalLinksMin") }), /* @__PURE__ */ h(q, {
								type: "number",
								min: 0,
								value: n.internal_links_min ?? 2,
								onChange: (e) => O("internal_links_min", Number(e.target.value))
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.internalLinksMax") }), /* @__PURE__ */ h(q, {
								type: "number",
								min: 0,
								value: n.internal_links_max ?? 4,
								onChange: (e) => O("internal_links_max", Number(e.target.value))
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ g(U, {
				id: "ai-sec-design",
				children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.settingsDesign") }) }), /* @__PURE__ */ g(K, {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ g("div", {
							className: "flex items-center justify-between gap-3 rounded-md border px-3 py-2",
							children: [/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h(Z, {
								htmlFor: "palette_mode",
								children: e("aiContent.paletteMode")
							}), /* @__PURE__ */ h("p", {
								className: "text-muted-foreground text-xs",
								children: e("aiContent.paletteModeHint")
							})] }), /* @__PURE__ */ g("select", {
								id: "palette_mode",
								className: "flex h-9 rounded-md border bg-background px-3 text-sm",
								value: n.palette_mode ?? "site",
								onChange: (e) => O("palette_mode", e.target.value),
								children: [/* @__PURE__ */ h("option", {
									value: "site",
									children: e("aiContent.paletteModeSite")
								}), /* @__PURE__ */ h("option", {
									value: "suggest",
									children: e("aiContent.paletteModeSuggest")
								})]
							})]
						}),
						/* @__PURE__ */ h("div", {
							className: "flex flex-wrap gap-2",
							children: S.data?.palette ? Object.entries(S.data.palette).map(([e, t]) => /* @__PURE__ */ g("div", {
								className: "flex items-center gap-2 rounded-md border px-2 py-1 text-xs",
								children: [
									/* @__PURE__ */ h("span", {
										className: "inline-block size-4 rounded-sm border",
										style: { background: t }
									}),
									/* @__PURE__ */ h("span", {
										className: "text-muted-foreground",
										children: e
									}),
									/* @__PURE__ */ h("span", {
										className: "font-mono",
										children: t
									})
								]
							}, e)) : null
						}),
						/* @__PURE__ */ g("p", {
							className: "text-muted-foreground text-xs",
							children: [
								e("aiContent.designSource"),
								": ",
								S.data?.source || "—",
								" ·",
								" ",
								S.data?.locked ? e("aiContent.designLocked") : e("aiContent.designUnlocked")
							]
						}),
						/* @__PURE__ */ g("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ h(H, {
									type: "button",
									size: "sm",
									variant: "outline",
									disabled: C.isPending,
									onClick: () => void C.mutateAsync(),
									children: e("aiContent.extractKit")
								}),
								/* @__PURE__ */ h(H, {
									type: "button",
									size: "sm",
									variant: "outline",
									disabled: T.isPending,
									onClick: () => void T.mutateAsync(),
									children: e("aiContent.unlockDesign")
								}),
								/* @__PURE__ */ h(H, {
									type: "button",
									size: "sm",
									variant: "ghost",
									disabled: w.isPending,
									onClick: () => void w.mutateAsync(),
									children: e("aiContent.resetDesign")
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ g(U, {
				id: "ai-sec-blog-image",
				children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.settingsBlogImage") }) }), /* @__PURE__ */ g(K, {
					className: "grid gap-4 md:grid-cols-2",
					children: [
						/* @__PURE__ */ h("p", {
							className: "text-muted-foreground text-sm md:col-span-2",
							children: e("aiContent.settingsBlogImageHint")
						}),
						/* @__PURE__ */ g("div", {
							className: "flex items-center justify-between gap-3 rounded-md border px-3 py-2 md:col-span-2",
							children: [/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h(Z, {
								htmlFor: "do_blog_image",
								children: e("aiContent.blogImageEnabled")
							}), /* @__PURE__ */ h("p", {
								className: "text-muted-foreground text-xs",
								children: e("aiContent.blogImageEnabledHint")
							})] }), /* @__PURE__ */ h($, {
								id: "do_blog_image",
								checked: n.do_blog_image !== !1,
								onCheckedChange: (e) => O("do_blog_image", !!e)
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.blogImageProvider") }), /* @__PURE__ */ g("select", {
								className: "flex h-9 w-full rounded-md border bg-background px-3 text-sm",
								value: n.blog_image_provider ?? "gapgpt",
								onChange: (e) => O("blog_image_provider", e.target.value),
								children: [/* @__PURE__ */ h("option", {
									value: "gapgpt",
									children: e("aiContent.gapgpt")
								}), /* @__PURE__ */ h("option", {
									value: "openai",
									children: "OpenAI"
								})]
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ h(Z, { children: e("aiContent.blogImageModel") }),
								/* @__PURE__ */ h(q, {
									list: "blog-image-models",
									value: n.blog_image_model ?? "gpt-image-1",
									onChange: (e) => O("blog_image_model", e.target.value),
									placeholder: "gpt-image-1"
								}),
								/* @__PURE__ */ g("datalist", {
									id: "blog-image-models",
									children: [
										(_.data?.models ?? []).filter((e) => /dall-e|gpt-image|flux|imagen|image/i.test(e.id)).map((e) => /* @__PURE__ */ h("option", { value: e.id }, e.id)),
										/* @__PURE__ */ h("option", { value: "gpt-image-1" }),
										/* @__PURE__ */ h("option", { value: "dall-e-3" })
									]
								}),
								/* @__PURE__ */ h("p", {
									className: "text-muted-foreground text-xs",
									children: e("aiContent.blogImageModelHint")
								})
							]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.blogImageAesthetic") }), /* @__PURE__ */ h("select", {
								className: "flex h-9 w-full rounded-md border bg-background px-3 text-sm",
								value: n.blog_image_aesthetic ?? "vintage",
								onChange: (e) => O("blog_image_aesthetic", e.target.value),
								children: [
									"vintage",
									"retro",
									"modern",
									"minimal",
									"luxury",
									"rustic",
									"industrial",
									"art_deco",
									"mid_century",
									"scandinavian",
									"bohemian",
									"editorial",
									"cinematic",
									"dark_moody",
									"bright_airy",
									"persian_traditional"
								].map((t) => /* @__PURE__ */ h("option", {
									value: t,
									children: e(`aiContent.blogAesthetic.${t}`)
								}, t))
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.blogImageEra") }), /* @__PURE__ */ h("select", {
								className: "flex h-9 w-full rounded-md border bg-background px-3 text-sm",
								value: n.blog_image_era ?? "generic",
								onChange: (e) => O("blog_image_era", e.target.value),
								disabled: !["vintage", "retro"].includes(n.blog_image_aesthetic ?? "vintage"),
								children: [
									"generic",
									"1950s",
									"1960s",
									"1970s",
									"1980s",
									"1990s"
								].map((t) => /* @__PURE__ */ h("option", {
									value: t,
									children: e(`aiContent.blogEra.${t}`)
								}, t))
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.blogImageMedium") }), /* @__PURE__ */ h("select", {
								className: "flex h-9 w-full rounded-md border bg-background px-3 text-sm",
								value: n.blog_image_medium ?? "photorealistic",
								onChange: (e) => O("blog_image_medium", e.target.value),
								children: [
									"photorealistic",
									"cinematic_photo",
									"film_photography",
									"illustration",
									"watercolor",
									"cartoon",
									"3d_render",
									"flat_vector",
									"collage",
									"analog_film"
								].map((t) => /* @__PURE__ */ h("option", {
									value: t,
									children: e(`aiContent.blogMedium.${t}`)
								}, t))
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.blogImageSubject") }), /* @__PURE__ */ h("select", {
								className: "flex h-9 w-full rounded-md border bg-background px-3 text-sm",
								value: n.blog_image_subject ?? "product_lifestyle",
								onChange: (e) => O("blog_image_subject", e.target.value),
								children: [
									"product_lifestyle",
									"still_life",
									"scene",
									"people",
									"abstract"
								].map((t) => /* @__PURE__ */ h("option", {
									value: t,
									children: e(`aiContent.blogSubject.${t}`)
								}, t))
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "flex items-center justify-between gap-3 rounded-md border px-3 py-2 md:col-span-2",
							children: [/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h(Z, {
								htmlFor: "blog_image_use_palette",
								children: e("aiContent.blogImageUsePalette")
							}), /* @__PURE__ */ h("p", {
								className: "text-muted-foreground text-xs",
								children: e("aiContent.blogImageUsePaletteHint")
							})] }), /* @__PURE__ */ h($, {
								id: "blog_image_use_palette",
								checked: n.blog_image_use_palette !== !1,
								onCheckedChange: (e) => O("blog_image_use_palette", !!e)
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.blogImagePaletteWeight") }), /* @__PURE__ */ h("select", {
								className: "flex h-9 w-full rounded-md border bg-background px-3 text-sm",
								value: n.blog_image_palette_weight ?? "dominant",
								onChange: (e) => O("blog_image_palette_weight", e.target.value),
								disabled: n.blog_image_use_palette === !1,
								children: [
									"subtle",
									"dominant",
									"overlay"
								].map((t) => /* @__PURE__ */ h("option", {
									value: t,
									children: e(`aiContent.blogPaletteWeight.${t}`)
								}, t))
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.blogImageAspect") }), /* @__PURE__ */ g("select", {
								className: "flex h-9 w-full rounded-md border bg-background px-3 text-sm",
								value: n.blog_image_aspect ?? "16:9",
								onChange: (e) => O("blog_image_aspect", e.target.value),
								children: [
									/* @__PURE__ */ h("option", {
										value: "16:9",
										children: "16:9"
									}),
									/* @__PURE__ */ h("option", {
										value: "4:3",
										children: "4:3"
									}),
									/* @__PURE__ */ h("option", {
										value: "1:1",
										children: "1:1"
									})
								]
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.blogImageQuality") }), /* @__PURE__ */ g("select", {
								className: "flex h-9 w-full rounded-md border bg-background px-3 text-sm",
								value: n.blog_image_quality ?? "hd",
								onChange: (e) => O("blog_image_quality", e.target.value),
								children: [/* @__PURE__ */ h("option", {
									value: "standard",
									children: e("aiContent.blogQuality.standard")
								}), /* @__PURE__ */ h("option", {
									value: "hd",
									children: e("aiContent.blogQuality.hd")
								})]
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.blogImageLighting") }), /* @__PURE__ */ h("select", {
								className: "flex h-9 w-full rounded-md border bg-background px-3 text-sm",
								value: n.blog_image_lighting ?? "natural",
								onChange: (e) => O("blog_image_lighting", e.target.value),
								children: [
									"natural",
									"studio",
									"golden_hour",
									"moody",
									"high_key"
								].map((t) => /* @__PURE__ */ h("option", {
									value: t,
									children: e(`aiContent.blogLighting.${t}`)
								}, t))
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.blogImageCamera") }), /* @__PURE__ */ h("select", {
								className: "flex h-9 w-full rounded-md border bg-background px-3 text-sm",
								value: n.blog_image_camera ?? "50mm",
								onChange: (e) => O("blog_image_camera", e.target.value),
								children: [
									"35mm",
									"50mm",
									"overhead",
									"closeup",
									"wide"
								].map((t) => /* @__PURE__ */ h("option", {
									value: t,
									children: e(`aiContent.blogCamera.${t}`)
								}, t))
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ h(Z, { children: e("aiContent.blogImageInlineCount") }),
								/* @__PURE__ */ h(q, {
									type: "number",
									min: 0,
									max: 3,
									value: n.blog_image_inline_count ?? 0,
									onChange: (e) => O("blog_image_inline_count", Math.min(3, Math.max(0, Number(e.target.value) || 0)))
								}),
								/* @__PURE__ */ h("p", {
									className: "text-muted-foreground text-xs",
									children: e("aiContent.blogImageInlineCountHint")
								})
							]
						}),
						/* @__PURE__ */ g("div", {
							className: "flex items-center justify-between gap-3 rounded-md border px-3 py-2",
							children: [/* @__PURE__ */ h(Z, {
								htmlFor: "blog_image_no_text",
								children: e("aiContent.blogImageNoText")
							}), /* @__PURE__ */ h($, {
								id: "blog_image_no_text",
								checked: n.blog_image_no_text !== !1,
								onCheckedChange: (e) => O("blog_image_no_text", !!e)
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "flex items-center justify-between gap-3 rounded-md border px-3 py-2",
							children: [/* @__PURE__ */ h("div", { children: /* @__PURE__ */ h(Z, {
								htmlFor: "blog_image_skip_if_thumb",
								children: e("aiContent.blogImageSkipIfThumb")
							}) }), /* @__PURE__ */ h($, {
								id: "blog_image_skip_if_thumb",
								checked: n.blog_image_skip_if_thumb !== !1,
								onCheckedChange: (e) => O("blog_image_skip_if_thumb", !!e)
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1 md:col-span-2",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.promptBlogImage") }), /* @__PURE__ */ h(xi, {
								rows: 3,
								value: n.prompt_blog_image ?? "",
								onChange: (e) => O("prompt_blog_image", e.target.value)
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ g(U, {
				id: "ai-sec-tones",
				children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.settingsTones") }) }), /* @__PURE__ */ g(K, {
					className: "space-y-2",
					children: [/* @__PURE__ */ h("p", {
						className: "text-muted-foreground text-sm",
						children: e("aiContent.settingsTonesHint")
					}), /* @__PURE__ */ h("div", {
						className: "grid gap-2 sm:grid-cols-2",
						children: oa.map((t) => {
							let r = n.tones ?? {}, i = !!r[t], a = oa.filter((e) => !!r[e]).length;
							return /* @__PURE__ */ g("div", {
								className: "flex items-center justify-between gap-3 rounded-md border px-3 py-2",
								children: [/* @__PURE__ */ h(Z, {
									htmlFor: `tone-${t}`,
									className: "text-sm font-normal",
									children: e(`aiContent.tone.${t}`)
								}), /* @__PURE__ */ h($, {
									id: `tone-${t}`,
									checked: i,
									onCheckedChange: (e) => {
										let n = !!e;
										!n && a <= 1 || O("tones", {
											...r,
											[t]: n
										});
									}
								})]
							}, t);
						})
					})]
				})]
			}),
			/* @__PURE__ */ g(U, {
				id: "ai-sec-system",
				children: [/* @__PURE__ */ g(W, {
					className: "flex flex-row items-center justify-between space-y-0",
					children: [/* @__PURE__ */ h(G, { children: e("aiContent.settingsSystemPrompt") }), /* @__PURE__ */ h(H, {
						type: "button",
						size: "sm",
						variant: "outline",
						onClick: () => O("prompt_system", n.prompt_defaults?.prompt_system ?? ""),
						children: e("aiContent.resetPrompt")
					})]
				}), /* @__PURE__ */ h(K, { children: /* @__PURE__ */ g("details", {
					className: "rounded-lg border p-3",
					open: !0,
					children: [/* @__PURE__ */ h("summary", {
						className: "cursor-pointer text-sm font-medium",
						children: e("aiContent.entityPrompt")
					}), /* @__PURE__ */ h(xi, {
						className: "mt-3",
						rows: 10,
						value: n.prompt_system ?? "",
						onChange: (e) => O("prompt_system", e.target.value)
					})]
				}) })]
			}),
			E.map((t) => {
				let r = !!n[t.doKey], i = String(n[t.promptKey] ?? "");
				return /* @__PURE__ */ g(U, {
					id: `ai-sec-${t.id}`,
					children: [/* @__PURE__ */ g(W, {
						className: "flex flex-row items-center justify-between space-y-0",
						children: [/* @__PURE__ */ h(G, { children: e(t.titleKey) }), /* @__PURE__ */ g("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ h(Z, {
								htmlFor: `do-${t.id}`,
								className: "text-sm font-normal",
								children: e("aiContent.doEntity")
							}), /* @__PURE__ */ h($, {
								id: `do-${t.id}`,
								checked: r,
								onCheckedChange: (e) => O(t.doKey, !!e)
							})]
						})]
					}), /* @__PURE__ */ g(K, {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ g("details", {
								className: "rounded-lg border p-3",
								children: [
									/* @__PURE__ */ h("summary", {
										className: "flex cursor-pointer items-center justify-between text-sm font-medium",
										children: /* @__PURE__ */ h("span", { children: e("aiContent.entityPrompt") })
									}),
									/* @__PURE__ */ h("div", {
										className: "mt-2 flex justify-end",
										children: /* @__PURE__ */ h(H, {
											type: "button",
											size: "sm",
											variant: "ghost",
											onClick: () => O(t.promptKey, n.prompt_defaults?.[String(t.promptKey)] ?? ""),
											children: e("aiContent.resetPrompt")
										})
									}),
									/* @__PURE__ */ h(xi, {
										rows: 4,
										disabled: !r,
										value: i,
										onChange: (e) => O(t.promptKey, e.target.value)
									})
								]
							}),
							t.id === "page" ? /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ g("details", {
								className: "rounded-lg border p-3",
								children: [/* @__PURE__ */ h("summary", {
									className: "cursor-pointer text-sm font-medium",
									children: e("aiContent.pageSystemPrompt")
								}), /* @__PURE__ */ h(xi, {
									className: "mt-3",
									rows: 8,
									disabled: !r,
									value: n.prompt_page_system ?? "",
									onChange: (e) => O("prompt_page_system", e.target.value)
								})]
							}), /* @__PURE__ */ g("div", {
								className: "grid gap-3 md:grid-cols-2",
								children: [
									/* @__PURE__ */ g("div", {
										className: "space-y-1",
										children: [
											/* @__PURE__ */ h(Z, { children: e("aiContent.pageProvider") }),
											/* @__PURE__ */ h("p", {
												className: "text-muted-foreground text-xs",
												children: e("aiContent.pageProviderHint")
											}),
											/* @__PURE__ */ g("select", {
												className: "flex h-9 w-full rounded-md border bg-background px-3 text-sm",
												disabled: !r,
												value: n.page_provider ?? "",
												onChange: (e) => O("page_provider", e.target.value),
												children: [
													/* @__PURE__ */ h("option", {
														value: "",
														children: e("aiContent.pageProviderDefault")
													}),
													/* @__PURE__ */ h("option", {
														value: "grok",
														children: "Grok"
													}),
													/* @__PURE__ */ h("option", {
														value: "gemini",
														children: "Gemini"
													}),
													/* @__PURE__ */ h("option", {
														value: "openai",
														children: "ChatGPT"
													}),
													/* @__PURE__ */ h("option", {
														value: "gapgpt",
														children: e("aiContent.gapgpt")
													})
												]
											})
										]
									}),
									/* @__PURE__ */ g("div", {
										className: "space-y-1",
										children: [
											/* @__PURE__ */ h(Z, { children: e("aiContent.pageModel") }),
											/* @__PURE__ */ h("p", {
												className: "text-muted-foreground text-xs",
												children: e("aiContent.pageModelHint")
											}),
											/* @__PURE__ */ h(q, {
												disabled: !r,
												value: n.page_model ?? "",
												onChange: (e) => O("page_model", e.target.value),
												placeholder: e("aiContent.pageModelPlaceholder")
											})
										]
									}),
									/* @__PURE__ */ g("div", {
										className: "space-y-1 md:col-span-2",
										children: [/* @__PURE__ */ h(Z, { children: e("aiContent.pageMaxTokens") }), /* @__PURE__ */ h(q, {
											type: "number",
											min: 0,
											disabled: !r,
											value: n.page_max_tokens ?? 64e3,
											onChange: (e) => O("page_max_tokens", Number(e.target.value))
										})]
									})
								]
							})] }) : null,
							/* @__PURE__ */ g("div", {
								className: "overflow-x-auto rounded-lg border",
								children: [/* @__PURE__ */ g("div", {
									className: "bg-muted/40 text-muted-foreground grid grid-cols-[auto_1fr_auto] gap-3 px-3 py-2 text-xs font-medium",
									children: [
										/* @__PURE__ */ h("span", { children: e("aiContent.doEntity") }),
										/* @__PURE__ */ h("span", { children: e("aiContent.settingsFields") }),
										/* @__PURE__ */ h("span", { children: e("aiContent.settingsLength") })
									]
								}), t.fields.map((i) => {
									let a = n.fields?.[t.id]?.[i] ?? {
										enabled: !0,
										length: 0,
										unit: "words"
									}, o = sa[i];
									return /* @__PURE__ */ g("div", {
										className: "grid grid-cols-[auto_1fr_auto] items-center gap-3 border-t px-3 py-2",
										children: [
											/* @__PURE__ */ h($, {
												checked: !!a.enabled,
												disabled: !r,
												onCheckedChange: (e) => k(t.id, i, { enabled: !!e })
											}),
											/* @__PURE__ */ h("span", {
												className: "text-sm",
												children: e(`aiContent.field.${i}`)
											}),
											o ? /* @__PURE__ */ g("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ h(q, {
													className: "w-20",
													type: "number",
													min: 0,
													disabled: !r || !a.enabled,
													value: a.length,
													onChange: (e) => k(t.id, i, { length: Number(e.target.value) })
												}), /* @__PURE__ */ h("select", {
													className: "flex h-9 rounded-md border bg-background px-2 text-sm",
													disabled: !r || !a.enabled,
													value: a.unit,
													onChange: (e) => k(t.id, i, { unit: e.target.value }),
													children: o.map((t) => /* @__PURE__ */ h("option", {
														value: t,
														children: e(`aiContent.unit.${t}`)
													}, t))
												})]
											}) : /* @__PURE__ */ h("span", {})
										]
									}, i);
								})]
							})
						]
					})]
				}, t.id);
			}),
			/* @__PURE__ */ g(U, {
				id: "ai-sec-automation",
				children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.settingsAutomation") }) }), /* @__PURE__ */ g(K, {
					className: "grid gap-3 md:grid-cols-2",
					children: [
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.dailyBlogQuota") }), /* @__PURE__ */ h(q, {
								type: "number",
								value: n.daily_blog_quota ?? 1,
								onChange: (e) => O("daily_blog_quota", Number(e.target.value))
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.dailyProductQuota") }), /* @__PURE__ */ h(q, {
								type: "number",
								value: n.daily_product_quota ?? 5,
								onChange: (e) => O("daily_product_quota", Number(e.target.value))
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ h(Z, { children: e("aiContent.publishStatus") }), /* @__PURE__ */ g("select", {
								className: "flex h-9 w-full rounded-md border bg-background px-3 text-sm",
								value: n.publish_status ?? "draft",
								onChange: (e) => O("publish_status", e.target.value),
								children: [
									/* @__PURE__ */ h("option", {
										value: "draft",
										children: "draft"
									}),
									/* @__PURE__ */ h("option", {
										value: "pending",
										children: "pending"
									}),
									/* @__PURE__ */ h("option", {
										value: "publish",
										children: "publish"
									})
								]
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "flex items-center gap-2 pt-6",
							children: [/* @__PURE__ */ h(Vn, {
								checked: !!n.auto_publish,
								onCheckedChange: (e) => O("auto_publish", !!e),
								id: "auto_publish"
							}), /* @__PURE__ */ h(Z, {
								htmlFor: "auto_publish",
								children: e("aiContent.autoPublish")
							})]
						}),
						/* @__PURE__ */ g("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ h(Vn, {
								checked: !!n.enabled,
								onCheckedChange: (e) => O("enabled", !!e),
								id: "enabled"
							}), /* @__PURE__ */ h(Z, {
								htmlFor: "enabled",
								children: e("aiContent.enabled")
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ g(U, { children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.settingsCatalog") }) }), /* @__PURE__ */ g(K, {
				className: "grid gap-4 md:grid-cols-2",
				children: [
					/* @__PURE__ */ g("div", {
						className: "flex items-center justify-between gap-3 rounded-md border px-3 py-2 md:col-span-2",
						children: [/* @__PURE__ */ h(Z, {
							htmlFor: "catalog_assign_categories",
							children: e("aiContent.catalogAssignCats")
						}), /* @__PURE__ */ h($, {
							id: "catalog_assign_categories",
							checked: n.catalog_assign_categories !== !1,
							onCheckedChange: (e) => O("catalog_assign_categories", !!e)
						})]
					}),
					/* @__PURE__ */ g("div", {
						className: "flex items-center justify-between gap-3 rounded-md border px-3 py-2 md:col-span-2",
						children: [/* @__PURE__ */ h(Z, {
							htmlFor: "catalog_assign_brands",
							children: e("aiContent.catalogAssignBrands")
						}), /* @__PURE__ */ h($, {
							id: "catalog_assign_brands",
							checked: n.catalog_assign_brands !== !1,
							onCheckedChange: (e) => O("catalog_assign_brands", !!e)
						})]
					}),
					/* @__PURE__ */ g("div", {
						className: "flex items-center justify-between gap-3 rounded-md border px-3 py-2 md:col-span-2",
						children: [/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h(Z, {
							htmlFor: "catalog_create_terms",
							children: e("aiContent.catalogCreateTerms")
						}), /* @__PURE__ */ h("p", {
							className: "text-muted-foreground text-xs",
							children: e("aiContent.catalogCreateTermsHint")
						})] }), /* @__PURE__ */ h($, {
							id: "catalog_create_terms",
							checked: n.catalog_create_terms !== !1,
							onCheckedChange: (e) => O("catalog_create_terms", !!e)
						})]
					}),
					/* @__PURE__ */ g("div", {
						className: "flex items-center justify-between gap-3 rounded-md border px-3 py-2 md:col-span-2",
						children: [/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h(Z, {
							htmlFor: "catalog_only_missing",
							children: e("aiContent.catalogOnlyMissing")
						}), /* @__PURE__ */ h("p", {
							className: "text-muted-foreground text-xs",
							children: e("aiContent.catalogOnlyMissingHint")
						})] }), /* @__PURE__ */ h($, {
							id: "catalog_only_missing",
							checked: n.catalog_only_missing !== !1,
							onCheckedChange: (e) => O("catalog_only_missing", !!e)
						})]
					}),
					/* @__PURE__ */ g("div", {
						className: "space-y-1 md:col-span-2",
						children: [/* @__PURE__ */ h(Z, { children: e("aiContent.promptCatalog") }), /* @__PURE__ */ h(xi, {
							rows: 4,
							value: n.prompt_catalog ?? "",
							onChange: (e) => O("prompt_catalog", e.target.value)
						})]
					}),
					/* @__PURE__ */ g("div", {
						className: "flex items-center justify-between gap-3 rounded-md border px-3 py-2 md:col-span-2",
						children: [/* @__PURE__ */ h(Z, {
							htmlFor: "title_enabled",
							children: e("aiContent.titleEnabled")
						}), /* @__PURE__ */ h($, {
							id: "title_enabled",
							checked: n.title_enabled !== !1,
							onCheckedChange: (e) => O("title_enabled", !!e)
						})]
					}),
					/* @__PURE__ */ g("div", {
						className: "space-y-1 md:col-span-2",
						children: [
							/* @__PURE__ */ h(Z, { children: e("aiContent.titlePattern") }),
							/* @__PURE__ */ h(q, {
								value: n.title_pattern ?? "",
								onChange: (e) => O("title_pattern", e.target.value)
							}),
							/* @__PURE__ */ h("p", {
								className: "text-muted-foreground text-xs",
								children: e("aiContent.titlePatternHint")
							})
						]
					}),
					/* @__PURE__ */ g("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ h(Z, { children: e("aiContent.titleBrandScript") }), /* @__PURE__ */ g("select", {
							className: "flex h-9 w-full rounded-md border bg-background px-3 text-sm",
							value: n.title_brand_script ?? "fa",
							onChange: (e) => O("title_brand_script", e.target.value),
							children: [/* @__PURE__ */ h("option", {
								value: "fa",
								children: e("aiContent.titleBrandFa")
							}), /* @__PURE__ */ h("option", {
								value: "en",
								children: e("aiContent.titleBrandEn")
							})]
						})]
					}),
					/* @__PURE__ */ g("div", {
						className: "flex items-center justify-between gap-3 rounded-md border px-3 py-2",
						children: [/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h(Z, {
							htmlFor: "title_include_feature",
							children: e("aiContent.titleIncludeFeature")
						}), /* @__PURE__ */ h("p", {
							className: "text-muted-foreground text-xs",
							children: e("aiContent.titleIncludeFeatureHint")
						})] }), /* @__PURE__ */ h($, {
							id: "title_include_feature",
							checked: n.title_include_feature !== !1,
							onCheckedChange: (e) => O("title_include_feature", !!e)
						})]
					}),
					/* @__PURE__ */ g("div", {
						className: "space-y-1 md:col-span-2",
						children: [/* @__PURE__ */ h(Z, { children: e("aiContent.promptTitle") }), /* @__PURE__ */ h(xi, {
							rows: 4,
							value: n.prompt_title ?? "",
							onChange: (e) => O("prompt_title", e.target.value)
						})]
					})
				]
			})] }),
			/* @__PURE__ */ h("div", {
				className: "bg-background/95 sticky bottom-0 z-20 -mx-1 flex justify-end border-t px-1 py-3 backdrop-blur",
				children: /* @__PURE__ */ h(H, {
					onClick: () => void v.mutateAsync(),
					disabled: v.isPending,
					children: e("common.save")
				})
			})
		]
	});
}
//#endregion
//#region ../Modules/ai-content-module/client/pages/AiTaxonomiesPage.tsx
function la() {
	let { t: e, i18n: t } = l(), n = f(), [r, i] = c("blog"), [a, o] = c(["description", "seo"]), s = d({
		queryKey: [
			"ai-content",
			"suggest",
			r
		],
		queryFn: () => ri(r)
	});
	X(s);
	let m = d({
		queryKey: ["ai-content", "cost-estimate"],
		queryFn: () => Dr()
	});
	X(m);
	let _ = u({
		mutationFn: () => ni(r),
		onSuccess: () => {
			p.success(e("aiContent.jobQueued")), setTimeout(() => void n.invalidateQueries({ queryKey: ["ai-content", "suggest"] }), 2500);
		},
		onError: (t) => Y(e, t)
	}), v = u({
		mutationFn: () => ii(r),
		onSuccess: (t) => p.success(e("aiContent.catsApplied", { count: t.count })),
		onError: (t) => Y(e, t)
	}), y = u({
		mutationFn: () => ai("product_cat", void 0, a),
		onSuccess: (t) => p.success(e("aiContent.batchQueued", { count: t.count })),
		onError: (t) => Y(e, t)
	}), b = u({
		mutationFn: () => ai("product_brand", void 0, a),
		onSuccess: (t) => p.success(e("aiContent.batchQueued", { count: t.count })),
		onError: (t) => Y(e, t)
	}), x = d({
		queryKey: [
			"ai-content",
			"proposals",
			"catalog"
		],
		queryFn: () => oi("catalog", "pending", 200),
		refetchInterval: 4e3
	});
	X(x);
	let S = u({
		mutationFn: () => si("catalog"),
		onSuccess: (t) => {
			p.success(e("aiContent.batchQueued", { count: t.count })), n.invalidateQueries({ queryKey: ["ai-content"] });
		},
		onError: (t) => Y(e, t)
	}), C = u({
		mutationFn: (e) => ci(e),
		onSuccess: () => {
			p.success(e("aiContent.proposalApplied")), n.invalidateQueries({ queryKey: [
				"ai-content",
				"proposals",
				"catalog"
			] });
		},
		onError: (t) => Y(e, t)
	}), w = u({
		mutationFn: () => li(500),
		onSuccess: (t) => {
			p.success(e("aiContent.catalogAppliedAll", {
				applied: t.applied,
				failed: t.failed
			})), n.invalidateQueries({ queryKey: [
				"ai-content",
				"proposals",
				"catalog"
			] });
		},
		onError: (t) => Y(e, t)
	}), T = u({
		mutationFn: (e) => ui(e),
		onSuccess: () => void n.invalidateQueries({ queryKey: [
			"ai-content",
			"proposals",
			"catalog"
		] }),
		onError: (t) => Y(e, t)
	}), E = u({
		mutationFn: () => ai("category", void 0, a),
		onSuccess: (t) => p.success(e("aiContent.batchQueued", { count: t.count })),
		onError: (t) => Y(e, t)
	}), D = s.data?.suggestions?.categories ?? [];
	return /* @__PURE__ */ g("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ g(U, { children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.suggestCats") }) }), /* @__PURE__ */ g(K, {
				className: "space-y-3",
				children: [/* @__PURE__ */ g("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ g("select", {
							className: "flex h-9 rounded-md border bg-background px-3 text-sm",
							value: r,
							onChange: (e) => i(e.target.value),
							children: [/* @__PURE__ */ h("option", {
								value: "blog",
								children: e("aiContent.typeBlog")
							}), /* @__PURE__ */ h("option", {
								value: "product",
								children: e("aiContent.typeProduct")
							})]
						}),
						/* @__PURE__ */ h(H, {
							size: "sm",
							onClick: () => void _.mutateAsync(),
							disabled: _.isPending,
							children: e("aiContent.suggest")
						}),
						/* @__PURE__ */ h(H, {
							size: "sm",
							variant: "outline",
							onClick: () => void v.mutateAsync(),
							disabled: v.isPending || !D.length,
							children: e("aiContent.applySuggestions")
						}),
						/* @__PURE__ */ h(H, {
							size: "sm",
							variant: "ghost",
							onClick: () => void s.refetch(),
							children: e("common.refresh")
						})
					]
				}), /* @__PURE__ */ g("div", {
					className: "space-y-2",
					children: [D.map((e, t) => /* @__PURE__ */ g("div", {
						className: "rounded-md border p-2 text-sm",
						children: [
							/* @__PURE__ */ h("div", {
								className: "font-medium",
								children: e.name
							}),
							/* @__PURE__ */ h("div", {
								className: "text-muted-foreground",
								children: e.description
							}),
							e.children?.length ? /* @__PURE__ */ h("div", {
								className: "mt-1 text-xs",
								children: e.children.join(" · ")
							}) : null
						]
					}, `${e.name}-${t}`)), D.length ? null : /* @__PURE__ */ h("p", {
						className: "text-sm text-muted-foreground",
						children: e("aiContent.noSuggestions")
					})]
				})]
			})] }),
			/* @__PURE__ */ g(U, { children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.catalogAssignTitle") }) }), /* @__PURE__ */ g(K, {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ h("p", {
						className: "text-muted-foreground text-sm",
						children: e("aiContent.catalogAssignHint")
					}),
					/* @__PURE__ */ g("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ h(H, {
							size: "sm",
							onClick: () => void S.mutateAsync(),
							disabled: S.isPending,
							children: e("aiContent.catalogSuggestProducts")
						}), (x.data?.items?.length ?? 0) > 0 ? /* @__PURE__ */ h(H, {
							size: "sm",
							variant: "secondary",
							disabled: w.isPending || C.isPending,
							onClick: () => void w.mutateAsync(),
							children: e("aiContent.catalogApplyAll")
						}) : null]
					}),
					/* @__PURE__ */ g("div", {
						className: "space-y-2",
						children: [(x.data?.items ?? []).map((t) => {
							let n = t.proposed, r = [...(n.categories ?? []).map((e) => e.parent ? `${e.parent} › ${e.name}` : e.name || ""), ...(n.new_categories ?? []).map((e) => e.parent ? `${e.parent} › ${e.name}` : e.name || "")].filter(Boolean), i = n.brand || n.brand_name || "";
							return /* @__PURE__ */ g("div", {
								className: "flex flex-wrap items-start justify-between gap-2 border-b py-2 text-sm last:border-0",
								children: [/* @__PURE__ */ g("div", { children: [
									/* @__PURE__ */ h("div", {
										className: "font-medium",
										children: t.product_name || `#${t.product_id}`
									}),
									/* @__PURE__ */ h("div", {
										className: "text-muted-foreground",
										children: r.join(" · ") || "—"
									}),
									i ? /* @__PURE__ */ g("div", {
										className: "text-muted-foreground",
										children: [
											e("aiContent.settingsBrand"),
											": ",
											i
										]
									}) : null
								] }), /* @__PURE__ */ g("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ h(H, {
										size: "sm",
										variant: "outline",
										disabled: T.isPending,
										onClick: () => void T.mutateAsync(t.id),
										children: e("aiContent.proposalSkip")
									}), /* @__PURE__ */ h(H, {
										size: "sm",
										disabled: C.isPending,
										onClick: () => void C.mutateAsync(t.id),
										children: e("aiContent.proposalApply")
									})]
								})]
							}, t.id);
						}), x.data?.items?.length ? null : /* @__PURE__ */ h("p", {
							className: "text-sm text-muted-foreground",
							children: e("aiContent.noCatalogProposals")
						})]
					})
				]
			})] }),
			/* @__PURE__ */ g(U, { children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.fillTerms") }) }), /* @__PURE__ */ g(K, {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ g("p", {
						className: "text-muted-foreground text-sm",
						children: [
							e("aiContent.costPerTerm"),
							" ",
							/* @__PURE__ */ h(Q, {
								amount: m.data?.entities.product_cat?.cost_toman.mid ?? 0,
								locale: t.language
							}),
							" · ",
							e("aiContent.settingsBrand"),
							" ",
							/* @__PURE__ */ h(Q, {
								amount: m.data?.entities.product_brand?.cost_toman.mid ?? 0,
								locale: t.language
							}),
							" · ",
							e("aiContent.settingsBlogCat"),
							" ",
							/* @__PURE__ */ h(Q, {
								amount: m.data?.entities.blog_cat?.cost_toman.mid ?? 0,
								locale: t.language
							})
						]
					}),
					/* @__PURE__ */ h("div", {
						className: "flex flex-wrap gap-3",
						children: ["description", "seo"].map((t) => /* @__PURE__ */ g("label", {
							className: "flex items-center gap-2 text-sm",
							children: [/* @__PURE__ */ h("input", {
								type: "checkbox",
								checked: a.includes(t),
								onChange: (e) => o((n) => e.target.checked ? [...n, t] : n.filter((e) => e !== t))
							}), e(`aiContent.field.${t}`)]
						}, t))
					}),
					/* @__PURE__ */ g("div", {
						className: "flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ h(H, {
								size: "sm",
								onClick: () => void y.mutateAsync(),
								disabled: y.isPending || !a.length,
								children: e("aiContent.fillProductCats")
							}),
							/* @__PURE__ */ h(H, {
								size: "sm",
								variant: "outline",
								onClick: () => void b.mutateAsync(),
								disabled: b.isPending || !a.length,
								children: e("aiContent.fillBrands")
							}),
							/* @__PURE__ */ h(H, {
								size: "sm",
								variant: "outline",
								onClick: () => void E.mutateAsync(),
								disabled: E.isPending || !a.length,
								children: e("aiContent.fillBlogCats")
							})
						]
					})
				]
			})] })
		]
	});
}
//#endregion
//#region ../Modules/ai-content-module/client/pages/AiTitlesPage.tsx
function ua() {
	let { t: e } = l(), t = f(), [n, r] = c({}), i = d({
		queryKey: [
			"ai-content",
			"proposals",
			"title"
		],
		queryFn: () => oi("title", "pending", 500),
		refetchInterval: 4e3
	});
	X(i), a(() => {
		let e = {};
		for (let t of i.data?.items ?? []) {
			let n = String(t.proposed.name ?? "");
			e[t.id] = n;
		}
		r((t) => {
			let n = { ...e };
			for (let r of Object.keys(t)) {
				let i = Number(r);
				n[i] !== void 0 && t[i] !== void 0 && t[i] !== e[i] && (n[i] = t[i]);
			}
			return n;
		});
	}, [i.data?.items]);
	let o = u({
		mutationFn: () => si("title"),
		onSuccess: (n) => {
			p.success(e("aiContent.batchQueued", { count: n.count })), t.invalidateQueries({ queryKey: ["ai-content"] });
		},
		onError: (t) => Y(e, t)
	}), s = u({
		mutationFn: (e) => ci(e, { name: n[e] ?? "" }),
		onSuccess: () => {
			p.success(e("aiContent.proposalApplied")), t.invalidateQueries({ queryKey: [
				"ai-content",
				"proposals",
				"title"
			] });
		},
		onError: (t) => Y(e, t)
	}), m = u({
		mutationFn: (e) => ui(e),
		onSuccess: () => void t.invalidateQueries({ queryKey: [
			"ai-content",
			"proposals",
			"title"
		] }),
		onError: (t) => Y(e, t)
	}), v = u({
		mutationFn: (e) => di("title", e),
		onSuccess: () => {
			p.success(e("aiContent.jobQueued")), t.invalidateQueries({ queryKey: ["ai-content"] });
		},
		onError: (t) => Y(e, t)
	});
	return /* @__PURE__ */ g("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ g("div", {
			className: "flex flex-wrap items-center gap-2",
			children: [/* @__PURE__ */ h(H, {
				size: "sm",
				onClick: () => void o.mutateAsync(),
				disabled: o.isPending,
				children: e("aiContent.titleSuggestAll")
			}), /* @__PURE__ */ h("p", {
				className: "text-muted-foreground text-sm",
				children: e("aiContent.titleSuggestAllHint")
			})]
		}), /* @__PURE__ */ g(U, { children: [/* @__PURE__ */ h(W, { children: /* @__PURE__ */ h(G, { children: e("aiContent.titlesPageTitle") }) }), /* @__PURE__ */ g(K, {
			className: "space-y-3",
			children: [(i.data?.items ?? []).map((t) => {
				let i = String(t.current.name ?? t.product_name);
				return /* @__PURE__ */ g("div", {
					className: "grid gap-2 border-b py-3 last:border-0 md:grid-cols-[1fr_1fr_auto]",
					children: [
						/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h("div", {
							className: "text-muted-foreground text-xs",
							children: e("aiContent.titleCurrent")
						}), /* @__PURE__ */ h(_, {
							className: "text-sm font-medium underline-offset-2 hover:underline",
							to: `/shop/products/${t.product_id}`,
							children: i
						})] }),
						/* @__PURE__ */ g("div", { children: [/* @__PURE__ */ h("div", {
							className: "text-muted-foreground text-xs",
							children: e("aiContent.titleProposed")
						}), /* @__PURE__ */ h(q, {
							value: n[t.id] ?? "",
							onChange: (e) => r((n) => ({
								...n,
								[t.id]: e.target.value
							}))
						})] }),
						/* @__PURE__ */ g("div", {
							className: "flex flex-wrap items-end gap-2",
							children: [
								/* @__PURE__ */ h(H, {
									size: "sm",
									disabled: s.isPending,
									onClick: () => void s.mutateAsync(t.id),
									children: e("aiContent.proposalApply")
								}),
								/* @__PURE__ */ h(H, {
									size: "sm",
									variant: "outline",
									disabled: m.isPending,
									onClick: () => void m.mutateAsync(t.id),
									children: e("aiContent.proposalSkip")
								}),
								/* @__PURE__ */ h(H, {
									size: "sm",
									variant: "ghost",
									disabled: v.isPending,
									onClick: () => void v.mutateAsync(t.product_id),
									children: e("aiContent.titleRedo")
								})
							]
						})
					]
				}, t.id);
			}), i.data?.items?.length ? null : /* @__PURE__ */ h("p", {
				className: "text-sm text-muted-foreground",
				children: e("aiContent.noTitleProposals")
			})]
		})] })]
	});
}
//#endregion
//#region ../Modules/ai-content-module/client/module-entry.tsx
var da = {
	"ai-content": Zi,
	"ai-content/jobs": Yi,
	"ai-content/calendar": Si,
	"ai-content/blog": yi,
	"ai-content/products": ea,
	"ai-content/titles": ua,
	"ai-content/pages": Qi,
	"ai-content/taxonomies": la,
	"ai-content/attributes": vi,
	"ai-content/settings": ca
}, fa = { routes: da };
//#endregion
export { fa as default, da as routes };
