// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = {}, n = [], r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), S = (e) => x(e).slice(8, -1), C = (e) => x(e) === "[object Object]", w = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, T = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), E = 1e4, ee = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > E && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, D = /-\w/g, O = /* @__PURE__ */ ee((e) => e.replace(D, (e) => e.slice(1).toUpperCase())), te = /\B([A-Z])/g, k = /* @__PURE__ */ ee((e) => e.replace(te, "-$1").toLowerCase()), ne = /* @__PURE__ */ ee((e) => e.charAt(0).toUpperCase() + e.slice(1)), re = /* @__PURE__ */ ee((e) => e ? `on${ne(e)}` : ""), ie = (e, t) => !Object.is(e, t), A = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, ae = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, oe = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, se = (e) => {
	let t = g(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, ce, le = () => ce ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function ue(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? me(r) : ue(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var de = /;(?![^(]*\))/g, fe = /:([^]+)/, pe = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function me(e) {
	let t = {};
	return e.replace(pe, (e) => e.startsWith("/*") ? "" : e).split(de).forEach((e) => {
		if (e) {
			let n = e.split(fe);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function he(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = he(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
function ge(e) {
	if (!e) return null;
	let { class: t, style: n } = e;
	return t && !g(t) && (e.class = he(t)), n && (e.style = ue(n)), e;
}
var _e = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", j = /* @__PURE__ */ e(_e);
_e + "";
function et(e) {
	return !!e || e === "";
}
function tt(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = at(e[i], t[i], n);
	return r;
}
function nt(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && at(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function rt(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? nt(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = u(e, r), a = u(t, r);
		if (i && !a || !i && a || !at(e[r], t[r], n)) return !1;
	}
	return ot(e) === ot(t);
}
function it(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function at(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? it(e, t, n, tt) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : it(e, t, n, rt) : String(e) === String(t))));
}
function ot(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? x(e) : String(e);
}
var st = (e) => !!(e && e.__v_isRef === !0), M = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? st(e) ? M(e.value) : JSON.stringify(e, ct, 2) : String(e), ct = (e, t) => st(t) ? ct(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[lt(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => lt(e)) } : _(t) ? lt(t) : v(t) && !d(t) && !C(t) ? String(t) : t, lt = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, N, ut = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && N && (N.active ? (this.parent = N, this.index = (N.scopes || (N.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = N;
			try {
				return N = this, e();
			} finally {
				N = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = N, N = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (N === this) N = this.prevScope;
			else {
				let e = N;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function dt() {
	return N;
}
function ft(e, t = !1) {
	N && (N.active ? N.cleanups.push(e) : e());
}
var P, pt = /* @__PURE__ */ new WeakSet(), mt = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, N && (N.active ? N.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, pt.has(this) && (pt.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || en(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, mn(this), rn(this);
		let e = P, t = un;
		P = this, un = !0;
		try {
			return this.fn();
		} finally {
			an(this), P = e, un = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) cn(e);
			this.deps = this.depsTail = void 0, mn(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? pt.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		on(this) && this.run();
	}
	get dirty() {
		return on(this);
	}
}, ht = 0, gt, _t;
function en(e, t = !1) {
	e.flags |= 8, t ? (e.next = _t, _t = e) : (e.next = gt, gt = e);
}
function tn() {
	ht++;
}
function nn() {
	if (--ht > 0) return;
	if (_t) {
		let e = _t;
		for (_t = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; gt;) {
		let t = gt;
		for (gt = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function rn(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function an(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), cn(r), ln(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function on(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (sn(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function sn(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === hn) || (e.globalVersion = hn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !on(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = P, r = un;
	P = e, un = !0;
	try {
		rn(e);
		let n = e.fn(e._value);
		(t.version === 0 || ie(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		P = n, un = r, an(e), e.flags &= -3;
	}
}
function cn(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) cn(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function ln(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var un = !0, dn = [];
function fn() {
	dn.push(un), un = !1;
}
function pn() {
	let e = dn.pop();
	un = e === void 0 || e;
}
function mn(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = P;
		P = void 0;
		try {
			t();
		} finally {
			P = e;
		}
	}
}
var hn = 0, gn = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, _n = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!P || !un || P === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== P) t = this.activeLink = new gn(P, this), P.deps ? (t.prevDep = P.depsTail, P.depsTail.nextDep = t, P.depsTail = t) : P.deps = P.depsTail = t, er(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = P.depsTail, t.nextDep = void 0, P.depsTail.nextDep = t, P.depsTail = t, P.deps === t && (P.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, hn++, this.notify(e);
	}
	notify(e) {
		tn();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			nn();
		}
	}
};
function er(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) er(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var tr = /* @__PURE__ */ new WeakMap(), nr = /* @__PURE__ */ Symbol(""), rr = /* @__PURE__ */ Symbol(""), ir = /* @__PURE__ */ Symbol("");
function F(e, t, n) {
	if (un && P) {
		let t = tr.get(e);
		t || tr.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new _n()), r.map = t, r.key = n), r.track();
	}
}
function ar(e, t, n, r, i, a) {
	let o = tr.get(e);
	if (!o) {
		hn++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (tn(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === ir || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(ir)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(nr)), f(e) && s(o.get(rr)));
				break;
			case "delete":
				i || (s(o.get(nr)), f(e) && s(o.get(rr)));
				break;
			case "set": f(e) && s(o.get(nr));
		}
	}
	nn();
}
function or(e, t) {
	let n = tr.get(e);
	return n && n.get(t);
}
function sr(e) {
	let t = /* @__PURE__ */ L(e);
	return t === e || (F(t, "iterate", ir), /* @__PURE__ */ I(e)) ? t : /* @__PURE__ */ ua(e) ? /* @__PURE__ */ la(e) ? t.map((e) => pa(fa(e))) : t.map(pa) : t.map(fa);
}
function cr(e) {
	return F(e = /* @__PURE__ */ L(e), "iterate", ir), e;
}
var lr = (e) => pa(fa(e));
function ur(e) {
	return /* @__PURE__ */ ua(e) ? /* @__PURE__ */ la(e) ? lr : pa : fa;
}
var dr = {
	__proto__: null,
	[Symbol.iterator]() {
		return fr(this, Symbol.iterator, ur(this));
	},
	concat(...e) {
		return sr(this).concat(...e.map((e) => d(e) ? sr(e) : e));
	},
	entries() {
		let e = ur(this);
		return fr(this, "entries", (t) => (t[1] = e(t[1]), t));
	},
	every(e, t) {
		return hr(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return hr(this, "filter", e, t, (e) => e.map(ur(this)), arguments);
	},
	find(e, t) {
		return hr(this, "find", e, t, (e) => ur(this)(e), arguments);
	},
	findIndex(e, t) {
		return hr(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return hr(this, "findLast", e, t, (e) => ur(this)(e), arguments);
	},
	findLastIndex(e, t) {
		return hr(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return hr(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return _r(this, "includes", e);
	},
	indexOf(...e) {
		return _r(this, "indexOf", e);
	},
	join(e) {
		return sr(this).join(e);
	},
	lastIndexOf(...e) {
		return _r(this, "lastIndexOf", e);
	},
	map(e, t) {
		return hr(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return ei(this, "pop");
	},
	push(...e) {
		return ei(this, "push", e);
	},
	reduce(e, ...t) {
		return gr(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return gr(this, "reduceRight", e, t);
	},
	shift() {
		return ei(this, "shift");
	},
	some(e, t) {
		return hr(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return ei(this, "splice", e);
	},
	toReversed() {
		return sr(this).toReversed();
	},
	toSorted(e) {
		return sr(this).toSorted(e);
	},
	toSpliced(...e) {
		return sr(this).toSpliced(...e);
	},
	unshift(...e) {
		return ei(this, "unshift", e);
	},
	values() {
		return fr(this, "values", ur(this));
	}
};
function fr(e, t, n) {
	let r = cr(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ I(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => pr(a.next(), n), i !== mr[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => pr(a._next(), n);
	}
	return a;
}
function pr(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var mr = Array.prototype;
function hr(e, t, n, r, i, a) {
	let o = cr(e), s = o !== e && !/* @__PURE__ */ I(e), c = o[t];
	if (c !== mr[t]) {
		let t = c.apply(e, a);
		return s ? fa(t) : t;
	}
	let l = n;
	if (o !== e) {
		if (s) {
			let t = ur(e);
			l = function(r, i) {
				return n.call(this, t(r), i, e);
			};
		} else n.length > 2 && (l = function(t, r) {
			return n.call(this, t, r, e);
		});
	}
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function gr(e, t, n, r) {
	let i = cr(e), a = i !== e && !/* @__PURE__ */ I(e), o = n, s = !1;
	if (i !== e) {
		if (a) {
			let t = ur(e);
			s = r.length === 0, o = function(r, i, a) {
				return s && (s = !1, r = t(r)), n.call(this, r, t(i), a, e);
			};
		} else n.length > 3 && (o = function(t, r, i) {
			return n.call(this, t, r, i, e);
		});
	}
	let c = i[t](o, ...r);
	return s ? ur(e)(c) : c;
}
function _r(e, t, n) {
	let r = /* @__PURE__ */ L(e);
	F(r, "iterate", ir);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ da(n[0]) ? (n[0] = /* @__PURE__ */ L(n[0]), r[t](...n)) : i;
}
function ei(e, t, n = []) {
	fn(), tn();
	let r = (/* @__PURE__ */ L(e))[t].apply(e, n);
	return nn(), pn(), r;
}
var ti = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), ni = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function ri(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ L(this);
	return F(t, "has", e), t.hasOwnProperty(e);
}
var ii = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? ia : ra : i ? na : ta).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = dr[t])) return e;
			if (t === "hasOwnProperty") return ri;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ R(e) ? e : n);
		if ((_(t) ? ni.has(t) : ti(t)) || (r || F(e, "get", t), i)) return o;
		if (/* @__PURE__ */ R(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ sa(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ sa(o) : /* @__PURE__ */ oa(o) : o;
	}
}, ai = class extends ii {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ ua(i);
			if (!/* @__PURE__ */ I(n) && !/* @__PURE__ */ ua(n) && (i = /* @__PURE__ */ L(i), n = /* @__PURE__ */ L(n)), !a && /* @__PURE__ */ R(i) && !/* @__PURE__ */ R(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ R(e) ? e : r);
		return e === /* @__PURE__ */ L(r) && s && (o ? ie(n, i) && ar(e, "set", t, n, i) : ar(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && ar(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _(t) && ni.has(t) || F(e, "has", t), n;
	}
	ownKeys(e) {
		return F(e, "iterate", d(e) ? "length" : nr), Reflect.ownKeys(e);
	}
}, oi = class extends ii {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, si = /* @__PURE__ */ new ai(), ci = /* @__PURE__ */ new oi(), li = /* @__PURE__ */ new ai(!0), ui = (e) => e, di = (e) => Reflect.getPrototypeOf(e);
function fi(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ L(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? ui : t ? pa : fa;
		return !t && F(a, "iterate", l ? rr : nr), s(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: c ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function pi(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function mi(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ L(r), a = /* @__PURE__ */ L(n);
			e || (ie(n, a) && F(i, "get", n), F(i, "get", a));
			let { has: o } = di(i), s = t ? ui : e ? pa : fa;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && F(/* @__PURE__ */ L(t), "iterate", nr), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ L(n), i = /* @__PURE__ */ L(t);
			return e || (ie(t, i) && F(r, "has", t), F(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ L(a), s = t ? ui : e ? pa : fa;
			return !e && F(o, "iterate", nr), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: pi("add"),
		set: pi("set"),
		delete: pi("delete"),
		clear: pi("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ L(this), r = di(n), i = /* @__PURE__ */ L(e), a = !t && !/* @__PURE__ */ I(e) && !/* @__PURE__ */ ua(e) ? i : e;
			return r.has.call(n, a) || ie(e, a) && r.has.call(n, e) || ie(i, a) && r.has.call(n, i) || (n.add(a), ar(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ I(n) || /* @__PURE__ */ ua(n) || (n = /* @__PURE__ */ L(n));
			let r = /* @__PURE__ */ L(this), { has: i, get: a } = di(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ L(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? ie(n, s) && ar(r, "set", e, n, s) : ar(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ L(this), { has: n, get: r } = di(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ L(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && ar(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ L(this), t = e.size !== 0, n = e.clear();
			return t && ar(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = fi(r, e, t);
	}), n;
}
function hi(e, t) {
	let n = mi(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var gi = { get: /* @__PURE__ */ hi(!1, !1) }, _i = { get: /* @__PURE__ */ hi(!1, !0) }, ea = { get: /* @__PURE__ */ hi(!0, !1) }, ta = /* @__PURE__ */ new WeakMap(), na = /* @__PURE__ */ new WeakMap(), ra = /* @__PURE__ */ new WeakMap(), ia = /* @__PURE__ */ new WeakMap();
function aa(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function oa(e) {
	return /* @__PURE__ */ ua(e) ? e : ca(e, !1, si, gi, ta);
}
// @__NO_SIDE_EFFECTS__
function sa(e) {
	return ca(e, !0, ci, ea, ra);
}
function ca(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = aa(S(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function la(e) {
	return /* @__PURE__ */ ua(e) ? /* @__PURE__ */ la(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function ua(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function I(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function da(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function L(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ L(t) : e;
}
var fa = (e) => v(e) ? /* @__PURE__ */ oa(e) : e, pa = (e) => v(e) ? /* @__PURE__ */ sa(e) : e;
// @__NO_SIDE_EFFECTS__
function R(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function z(e) {
	return ha(e, !1);
}
// @__NO_SIDE_EFFECTS__
function ma(e) {
	return ha(e, !0);
}
function ha(e, t) {
	return /* @__PURE__ */ R(e) ? e : new ga(e, t);
}
var ga = class {
	constructor(e, t) {
		this.dep = new _n(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ L(e), this._value = t ? e : fa(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ I(e) || /* @__PURE__ */ ua(e);
		e = n ? e : /* @__PURE__ */ L(e), ie(e, t) && (this._rawValue = e, this._value = n ? e : fa(e), this.dep.trigger());
	}
};
function _a(e) {
	return /* @__PURE__ */ R(e) ? e.value : e;
}
var eo = {
	get: (e, t, n) => t === "__v_raw" ? e : _a(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ R(i) && !/* @__PURE__ */ R(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function to(e) {
	return /* @__PURE__ */ la(e) ? e : new Proxy(e, eo);
}
var no = class {
	constructor(e, t, n) {
		this._object = e, this._defaultValue = n, this.__v_isRef = !0, this._value = void 0, this._key = _(t) ? t : String(t), this._raw = /* @__PURE__ */ L(e);
		let r = !0, i = e;
		if (!d(e) || _(this._key) || !w(this._key)) do
			r = !/* @__PURE__ */ da(i) || /* @__PURE__ */ I(i);
		while (r && (i = i.__v_raw));
		this._shallow = r;
	}
	get value() {
		let e = this._object[this._key];
		return this._shallow && (e = _a(e)), this._value = e === void 0 ? this._defaultValue : e;
	}
	set value(e) {
		if (this._shallow && /* @__PURE__ */ R(this._raw[this._key])) {
			let t = this._object[this._key];
			if (/* @__PURE__ */ R(t)) {
				t.value = e;
				return;
			}
		}
		this._object[this._key] = e;
	}
	get dep() {
		return or(this._raw, this._key);
	}
}, ro = class {
	constructor(e) {
		this._getter = e, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
	}
	get value() {
		return this._value = this._getter();
	}
};
// @__NO_SIDE_EFFECTS__
function io(e, t, n) {
	return /* @__PURE__ */ R(e) ? e : h(e) ? new ro(e) : v(e) && arguments.length > 1 ? function(e, t, n) {
		return new no(e, t, n);
	}(e, t, n) : /* @__PURE__ */ z(e);
}
var ao = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new _n(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = hn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && P !== this) return en(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return sn(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function oo(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new ao(r, i, n);
}
var so = {}, co = /* @__PURE__ */ new WeakMap(), lo = void 0;
function uo(e, t = !1, n = lo) {
	if (n) {
		let t = co.get(n);
		t || co.set(n, t = []), t.push(e);
	}
}
function fo(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f, onStop: p } = i, m = (e) => o ? e : /* @__PURE__ */ I(e) || o === !1 || o === 0 ? po(e, 1) : po(e), g, _, v, y, b = !1, x = !1;
	if (/* @__PURE__ */ R(e) ? (_ = () => e.value, b = /* @__PURE__ */ I(e)) : /* @__PURE__ */ la(e) ? (_ = () => m(e), b = !0) : d(e) ? (x = !0, b = e.some((e) => /* @__PURE__ */ la(e) || /* @__PURE__ */ I(e)), _ = () => e.map((e) => {
		if (/* @__PURE__ */ R(e)) return e.value;
		if (/* @__PURE__ */ la(e)) return m(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : _ = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (v) {
			fn();
			try {
				v();
			} finally {
				pn();
			}
		}
		let t = lo;
		lo = g;
		try {
			return f ? f(e, 3, [y]) : e(y);
		} finally {
			lo = t;
		}
	} : r, n && o) {
		let e = _, t = o === !0 ? 1e400 : o;
		_ = () => po(e(), x ? t + 1 : t);
	}
	let S = dt(), C = () => {
		g.stop(), S && S.active && c(S.effects, g);
	}, w = !1;
	if (s && n) {
		let e = n;
		n = (...t) => {
			w = !0;
			try {
				return e(...t);
			} finally {
				C();
			}
		};
	}
	let T = x ? Array(e.length).fill(so) : so, E = (e) => {
		if (!w && g.flags & 1 && (g.dirty || e)) {
			if (n) {
				let t = g.run();
				if (e || o || b || (x ? t.some((e, t) => ie(e, T[t])) : ie(t, T))) {
					let e = lo;
					fn();
					try {
						v && v(), lo = g;
						let e = [
							t,
							T === so ? void 0 : x && T[0] === so ? [] : T,
							y
						];
						T = t, f ? f(n, 3, e) : n(...e);
					} finally {
						lo = e, pn();
					}
				}
			} else g.run();
		}
	};
	return u && u(E), g = new mt(_), g.scheduler = l ? () => l(E, !1) : E, y = (e) => uo(e, !1, g), v = g.onStop = () => {
		let e = co.get(g);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			co.delete(g);
		}
	}, p && (g.onStop = () => {
		v(), p();
	}), n ? a ? E(!0) : T = g.run() : l ? l(E.bind(null, !0), !0) : g.run(), C.pause = g.pause.bind(g), C.resume = g.resume.bind(g), C.stop = C, C;
}
function po(e, t = 1e400, n) {
	if (t <= 0 || !v(e) || e.__v_skip || ((n ||= /* @__PURE__ */ new Map()).get(e) || 0) >= t) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ R(e)) po(e.value, t, n);
	else if (d(e)) {
		if (/* @__PURE__ */ la(e) && !/* @__PURE__ */ ua(e) && !/* @__PURE__ */ I(e)) {
			let r = /* @__PURE__ */ L(e);
			F(r, "iterate", ir);
			for (let e = 0; e < r.length; e++) {
				let i = r[e];
				po(/* @__PURE__ */ R(i) ? i : fa(i), t, n);
			}
		} else for (let r = 0; r < e.length; r++) po(e[r], t, n);
	} else if (p(e) || f(e)) e.forEach((e) => {
		po(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) po(e[r], t, n);
		let r = /* @__PURE__ */ L(e);
		for (let i of Object.getOwnPropertySymbols(r)) Object.prototype.propertyIsEnumerable.call(r, i) && po(e[i], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function mo(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		go(e, t, n);
	}
}
function ho(e, t, n, r) {
	if (h(e)) {
		let i = mo(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			go(e, t, n, void 0, !0);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(ho(e[a], t, n, r));
		return i;
	}
}
function go(e, n, r, i = !0, a = !1) {
	let o = n ? n.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: c } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, o = `https://vuejs.org/error-reference/#runtime-${r}`;
		for (; t;) {
			let n = t.ec;
			if (n && !t.isUnmounted && (!a || t.scope.active)) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, o) === !1) return;
			}
			t = t.parent;
		}
		if (s) {
			fn(), mo(s, null, 10, [
				e,
				i,
				o
			]), pn();
			return;
		}
	}
	_o(e, r, o, i, c);
}
function _o(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var B = [], es = -1, ts = [], ns = null, rs = 0, is = /* @__PURE__ */ Promise.resolve(), as = null;
function os(e) {
	let t = as || is;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function ss(e) {
	let t = es + 1, n = B.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = B[r], a = hs(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function cs(e) {
	if (!(e.flags & 1)) {
		let t = hs(e), n = B[B.length - 1];
		!n || !(e.flags & 2) && t >= hs(n) ? B.push(e) : B.splice(ss(t), 0, e), e.flags |= 1, ls();
	}
}
function ls() {
	as ||= is.then(gs);
}
function us(e) {
	if (!d(e)) ns && e.id === -1 ? ns.splice(rs + 1, 0, e) : e.flags & 1 || (ts.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) ts.push(e[t]);
	ls();
}
function ds(e, t, n, r = es + 1) {
	for (; r < B.length; r++) {
		let n = B[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			B.splice(r, 1), r = e ? r - 1 : es, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function fs(e, t, n = 0) {
	if (ts.length) {
		let e = ts, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < ts.length; i++) {
				let a = ts[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? ts[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => hs(e) - hs(t));
		if (ts.length = r, ns) {
			for (let e = 0; e < i.length; e++) ns.push(i[e]);
			return;
		}
		for (ns = i, rs = 0; rs < ns.length; rs++) {
			let e = ns[rs];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		ns = null, rs = 0;
	}
}
var ps = !1;
function ms(e, t) {
	if (ps) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(ts);
	e(), ps = !0;
	try {
		ds(void 0, t), fs(void 0, n, t);
	} finally {
		ps = !1;
	}
}
var hs = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function gs(e) {
	try {
		for (es = 0; es < B.length; es++) {
			let e = B[es];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), mo(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; es < B.length; es++) {
			let e = B[es];
			e && (e.flags &= -2);
		}
		es = -1, B.length = 0, fs(e), as = null, (B.length || ts.length) && gs(e);
	}
}
var V = null, _s = null;
function ec(e) {
	let t = V;
	return V = e, _s = e && e.type.__scopeId || null, t;
}
function tc(e, t = V, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && sm(-1);
		let i = ec(t), a = rm.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = rm.length; e > a; e--) am();
			ec(i), r._d && sm(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function nc(e, t, n, r) {
	let i = e;
	if (r === "beforeMount") e._mount = e;
	else if (r === "beforeUpdate") {
		let n = t && t._mount;
		n && (n._latest = e, e._mount = n);
	} else if (r === "mounted") {
		let t = e._latest;
		e._mount = e._latest = void 0, t && (i = t, t._mount = void 0);
	}
	let a = i.dirs, o = t && t.dirs;
	for (let c = 0; c < a.length; c++) {
		let l = a[c];
		o ? l.oldValue = o[c].value : r === "mounted" && l.oldValue !== void 0 && (l = s({}, l, { oldValue: void 0 }));
		let u = l.dir[r];
		u && (fn(), ho(u, n, 8, [
			e.el,
			l,
			i,
			t
		]), pn());
	}
}
function rc(e, t) {
	if (Z) {
		let n = Z.provides, r = Z.parent && Z.parent.provides;
		r === n && (n = Z.provides = Object.create(r)), n[e] = t;
	}
}
function ic(e, t, n = !1) {
	let r = oh();
	if (r || dd) {
		let i = dd ? dd._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var ac = /* @__PURE__ */ Symbol.for("v-scx"), oc = () => ic(ac);
function H(e, t, n) {
	return sc(e, t, n);
}
function sc(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (fh) {
		if (c === "sync") {
			let e = oc();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = Z, m;
	if (p && dt() !== p.scope) {
		if (p.scope.active) {
			let e = p.scope.run(() => new ut());
			e.run(() => ft(() => Promise.resolve().then(() => {
				p = null, m && (m.i = null);
			}))), u.onStop = () => e.stop();
		} else p = null;
	}
	u.call = (e, t, n) => ho(e, p, t, n);
	let h = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, W(e, p && p.suspense);
	} : c !== "sync" && (h = !0, u.scheduler = (e, t) => {
		t ? e() : cs(e);
	}), u.augmentJob = (e) => {
		m = e, n && (e.flags |= 4), h && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let g = fo(e, n, u);
	return fh && (f ? f.push(g) : d && g()), g;
}
function cc(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? lc(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = lh(this), s = sc(i, a.bind(r), n);
	return o(), s;
}
function lc(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var uc = /* @__PURE__ */ Symbol("_vte"), dc = (e) => e.__isTeleport, fc = /* @__PURE__ */ Symbol("_leaveCb");
function pc(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== tm) {
			t = n;
			break;
		}
	}
	return t;
}
function mc(e) {
	if (!ol(e)) return dc(e.type) && e.children ? pc(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function hc(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		hc(dc(n.type) && mc(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && hc(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === G && d(e.children)) {
		let n = ef(e.children, !1);
		n && hc(n, t);
	}
}
function gc(e) {
	if (e.component) return gc(e.component.subTree);
	if (e.type === G) {
		let t = d(e.children) && ef(e.children, !1);
		return t ? gc(t) : void 0;
	}
	if (e.type !== tm) return e;
}
// @__NO_SIDE_EFFECTS__
function _c(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function el(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function tl(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var nl = /* @__PURE__ */ new WeakMap();
function rl(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => rl(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (al(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && rl(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? tg(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ L(v), b = v === t ? i : (e) => !tl(_, e) && u(y, e), x = (e, t) => !(t && tl(_, t));
	if (m != null && m !== p) {
		if (il(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ R(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) mo(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ R(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : _[p] : x(p) || !e.k ? p.value : _[e.k];
					if (o) d(n) && c(n, s);
					else if (d(n)) n.includes(s) || n.push(s);
					else if (t) _[p] = [s], b(p) && (v[p] = _[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (_[e.k] = t);
					}
				} else t ? (_[p] = l, b(p) && (v[p] = l)) : n && (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l));
			};
			if (l) {
				let t = () => {
					i(), nl.delete(e);
				};
				t.id = -1, nl.set(e, t), W(t, r);
			} else il(e), i();
		}
	}
}
function il(e) {
	let t = nl.get(e);
	t && (t.flags |= 8, nl.delete(e));
}
le().requestIdleCallback, le().cancelIdleCallback;
var al = (e) => !!e.type.__asyncLoader, ol = (e) => e.type.__isKeepAlive;
function sl(e, t) {
	ll(e, "a", t);
}
function cl(e, t) {
	ll(e, "da", t);
}
function ll(e, t, n = Z) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (dl(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) ol(e.parent.vnode) && ul(r, t, n, e), e = e.parent;
	}
}
function ul(e, t, n, r) {
	let i = dl(t, e, r, !0), a = dl("um", () => c(r[t], i), n);
	a.flags = 16;
}
function dl(e, t, n = Z, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			fn();
			let i = lh(n), a = ho(t, n, e, r);
			return i(), pn(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var fl = (e) => (t, n = Z) => {
	fh && e !== "sp" || dl(e, (...e) => t(...e), n);
}, pl = fl("bm"), ml = fl("m"), hl = fl("bu"), gl = fl("u"), _l = fl("bum"), eu = fl("um"), tu = fl("sp"), nu = fl("rtg"), ru = fl("rtc");
function iu(e, t = Z) {
	dl("ec", e, t);
}
var au = /* @__PURE__ */ Symbol.for("v-ndc");
function ou(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ la(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ I(e), s = /* @__PURE__ */ ua(e), e = cr(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? pa(fa(e[n])) : fa(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (v(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
function su(e, t, n, r, i, a) {
	if (n ??= {}, V.ce || V.parent && al(V.parent) && V.parent.ce) {
		let e = a != null && n.key == null ? s({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), K(), lm(G, null, [Y("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let c = rm.length, l;
	K();
	try {
		let i = o && cu(o(n)), s = n.key || a || i && i.key;
		l = lm(G, { key: (s && !_(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = rm.length; e > c; e--) am();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function cu(e) {
	return e.some((e) => !um(e) || !(e.type === tm || e.type === G && !cu(e.children))) ? e : null;
}
var lu = (e) => e ? dh(e) ? tg(e) : lu(e.parent) : null, uu = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => lu(e.parent),
	$root: (e) => lu(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => td(e),
	$forceUpdate: (e) => e.f ||= () => {
		cs(e.update);
	},
	$nextTick: (e) => e.n ||= os.bind(e.proxy),
	$watch: (e) => cc.bind(e)
}), du = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), fu = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (du(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else mu && (s[n] = 0);
		}
		let d = uu[n], f, p;
		if (d) return n === "$attrs" && F(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return du(a, n) ? (a[n] = r, !0) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || du(n, c) || u(o, c) || u(i, c) || u(uu, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function pu(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var mu = !0;
function hu(e) {
	let t = td(e), n = e.proxy, i = e.ctx;
	mu = !1, t.beforeCreate && _u(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: S, destroyed: C, unmounted: w, render: T, renderTracked: E, renderTriggered: ee, errorCaptured: D, serverPrefetch: O, expose: te, inheritAttrs: k, components: ne, directives: re, filters: ie } = t;
	if (u && gu(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ oa(t));
	}
	if (mu = !0, o) for (let e in o) {
		let t = o[e], a = Q({
			get: h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : r,
			set: !h(t) && h(t.set) ? t.set.bind(n) : r
		});
		Object.defineProperty(i, e, {
			enumerable: !0,
			configurable: !0,
			get: () => a.value,
			set: (e) => a.value = e
		});
	}
	if (c) for (let e in c) ed(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			rc(t, e[t]);
		});
	}
	f && _u(f, e, "c");
	function A(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (A(pl, p), A(ml, m), A(hl, g), A(gl, _), A(sl, y), A(cl, b), A(iu, D), A(ru, E), A(nu, ee), A(_l, S), A(eu, w), A(tu, O), d(te)) {
		if (te.length) {
			let t = e.exposed ||= {};
			te.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	T && e.render === r && (e.render = T), k != null && (e.inheritAttrs = k), ne && (e.components = ne), re && (e.directives = re), O && el(e);
}
function gu(e, t, n = r) {
	d(e) && (e = ad(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? ic(r.from || n, r.default, !0) : ic(r.from || n) : ic(r), /* @__PURE__ */ R(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function _u(e, t, n) {
	ho(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function ed(e, t, n, r) {
	let i = r.includes(".") ? lc(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && H(i, n);
	} else if (h(e)) H(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => ed(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) && H(i, r, e);
		}
	}
}
function td(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => nd(c, e, o, !0)), nd(c, t, o)), v(t) && a.set(t, c), c;
}
function nd(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && nd(e, a, n, !0), i && i.forEach((t) => nd(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = rd[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var rd = {
	data: id,
	props: sd,
	emits: sd,
	methods: od,
	computed: od,
	beforeCreate: U,
	created: U,
	beforeMount: U,
	mounted: U,
	beforeUpdate: U,
	updated: U,
	beforeDestroy: U,
	beforeUnmount: U,
	destroyed: U,
	unmounted: U,
	activated: U,
	deactivated: U,
	errorCaptured: U,
	serverPrefetch: U,
	components: od,
	directives: od,
	watch: function(e, t) {
		if (!e) return t;
		if (!t) return e;
		let n = s(/* @__PURE__ */ Object.create(null), e);
		for (let r in t) n[r] = U(e[r], t[r]);
		return n;
	},
	provide: id,
	inject: function(e, t) {
		return od(ad(e), ad(t));
	}
};
function id(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function ad(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function U(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function od(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function sd(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), pu(e), pu(t ?? {})) : t;
}
function cd() {
	return {
		app: null,
		config: {
			isNativeTag: i,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var ld = 0;
function ud(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = cd(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: ld++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: ng,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && h(e.install) ? (a.add(e), e.install(l, ...t)) : h(e) && (a.add(e), e(l, ...t))), l;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), l;
			},
			component(e, t) {
				return t ? (i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, s) {
				if (!c) {
					let u = l._ceVNode || Y(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, tg(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (ho(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = dd;
				dd = l;
				try {
					return e();
				} finally {
					dd = t;
				}
			}
		};
		return l;
	};
}
var dd = null, fd = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${O(t)}Modifiers`] || e[`${k(t)}Modifiers`];
function pd(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && fd(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = a.map(oe)));
	let c, l = i[c = re(n)] || i[c = re(O(n))];
	!l && o && (l = i[c = re(k(n))]), l && ho(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, ho(u, e, 6, a);
	}
}
var md = /* @__PURE__ */ new WeakMap();
function hd(e, t, n = !1) {
	let r = n ? md : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = hd(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function gd(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, k(t)) || u(e, t));
}
function _d(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = ec(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = gm(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = gm(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : tf(c);
		}
	} catch (t) {
		rm.length = 0, go(t, e, 1), v = Y(tm);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = nf(y, a)), b = mm(b, y, !1, !0));
	}
	return n.dirs && (b = mm(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && hc(dc(b.type) && mc(b) || b, n.transition), v = b, ec(_), v;
}
function ef(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (um(r)) {
			if (r.type !== tm || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var tf = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, nf = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function rf(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? af(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (of(o, r, n) && !gd(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || af(r, o, l) : !!o;
	return !1;
}
function af(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || of(t, e, a) && !gd(n, a)) return !0;
	}
	return !1;
}
function of(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !at(r, i) : r !== i;
}
function sf({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var cf = {}, lf = () => Object.create(cf), uf = (e) => Object.getPrototypeOf(e) === cf;
function df(e, t, n, r = !1) {
	let i = {}, a = lf();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), pf(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ function(e) {
		return ca(e, !1, li, _i, na);
	}(i) : e.type.props ? i : a, e.attrs = a;
}
function ff(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ L(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (gd(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = O(o);
						i[t] = mf(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		pf(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = k(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = mf(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && ar(e.attrs, "set", "");
}
function pf(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (T(t)) continue;
		let l = n[t], d;
		a && u(a, d = O(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : gd(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ L(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = mf(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function mf(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = lh(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === k(n)) && (r = !0));
	}
	return r;
}
var hf = /* @__PURE__ */ new WeakMap();
function gf(e, r, i = !1) {
	let a = i ? hf : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = gf(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = O(c[e]);
		_f(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = O(e);
		if (_f(t)) {
			let n = c[e], r = l[t] = d(n) || h(n) ? { type: n } : s({}, n), i = r.type, a = !1, o = !0;
			if (d(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = h(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				}
				n === "String" && (o = !1);
			}
			else a = h(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || u(r, "default")) && f.push(t);
		}
	}
	let m = [l, f];
	return v(e) && a.set(e, m), m;
}
function _f(e) {
	return e[0] !== "$" && !T(e);
}
var ep = (e) => e === "_" || e === "_ctx" || e === "$stable", tp = (e) => d(e) ? e.map(gm) : [gm(e)], np = (e, t, n) => {
	if (t._n) return t;
	let r = tc((...e) => tp(t(...e)), n);
	return r._c = !1, r;
}, rp = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (ep(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = np(n, i, r);
		else if (i != null) {
			let e = tp(i);
			t[n] = () => e;
		}
	}
}, ip = (e, t) => {
	let n = tp(t);
	e.slots.default = () => n;
}, ap = (e, t, n) => {
	for (let r in t) (n || !ep(r)) && (e[r] = t[r]);
}, op = (e, t, n) => {
	let r = e.slots = lf();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (ap(r, t, n), n && ae(r, "_", e, !0)) : rp(t, r);
	} else t && ip(e, t);
}, sp = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : ap(a, n, r) : (o = !n.$stable, rp(n, a)), s = n;
	} else n && (ip(e, n), s = { default: 1 });
	if (o) for (let e in a) !ep(e) && s[e] == null && delete a[e];
}, W = function(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : us(e);
};
function cp(e, i) {
	let a = le();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !dm(e, t) && (i = j(e), pe(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case em:
				y(e, t, r, i);
				break;
			case tm:
				b(e, t, r, i);
				break;
			case nm:
				e ?? x(t, r, i, s);
				break;
			case G:
				ne(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? w(e, t, r, i, a, o, s, c, l) : f & 6 ? re(e, t, r, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, tt);
		}
		d != null && a ? rl(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && rl(e.ref, null, o, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, S = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, w = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) E(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), O(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, E = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && D(e.children, d, null, r, i, lp(e, a), s, u), _ && nc(e, null, r, "created"), ee(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !T(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && nh(f, r, e);
		}
		_ && nc(e, null, r, "beforeMount");
		let v = function(e, t) {
			return (!e || e && !e.pendingBranch) && t && !t.persisted;
		}(i, g);
		v ? g.beforeEnter(d) : g && !g.persisted && (d[_p] = !0), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && W(() => {
			try {
				f && nh(f, r, e), v && g.enter(d), _ && nc(e, null, r, "mounted");
			} finally {}
		}, i);
	}, ee = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || gp(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				ee(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, D = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? _m(e[l]) : gm(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, O = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && up(r, !1), (g = h.onVnodeBeforeUpdate) && nh(g, r, n, e), f && nc(n, e, r, "beforeUpdate"), r && up(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? te(e.dynamicChildren, d, l, r, i, lp(n, a), o) : s || ce(e, n, l, null, r, i, lp(n, a), o, !1), u > 0) {
			if (u & 16) k(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && k(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && W(() => {
			g && nh(g, r, n, e), f && nc(n, e, r, "updated");
		}, i);
	}, te = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || hp(c), d = u && (c.type === G || !dm(c, l) || c.shapeFlag & 198) ? m(u) : n;
			v(c, l, d, null, r, i, a, o, !0);
		}
	}, k = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !T(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (T(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, ne = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), D(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (te(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && dp(e, t, !0)) : ce(e, t, n, f, i, a, s, c, l);
	}, re = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : ie(t, n, r, i, a, o, c) : ae(e, t, c);
	}, ie = (e, t, n, r, i, a, o) => {
		let s = e.component = ah(e, r, i);
		if (ol(e) && (s.ctx.renderer = tt), ph(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, oe, o, a), !e.el) {
				let r = s.subTree = Y(tm);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else oe(s, e, t, n, i, a, o);
	}, ae = (e, t, n) => {
		let r = t.component = e.component;
		if (rf(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, se(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, oe = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = pp(e);
					if (n) {
						t && (t.el = c.el, se(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? W(t, i) : l());
							};
							t.flags = 48, W(t, i);
						});
						return;
					}
				}
				let u = t, d;
				up(e, !1), t ? (t.el = c.el, se(e, t, o)) : t = c, n && A(n), (d = t.props && t.props.onVnodeBeforeUpdate) && nh(d, s, t, c), up(e, !0);
				let f = _d(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el || hp(p)), j(p), e, i, a), t.el = f.el, u === null && sf(e, f.el), r && W(r, i), (d = t.props && t.props.onVnodeUpdated) && W(() => nh(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = al(t);
				if (up(e, !1), l && A(l), !m && (o = c && c.onVnodeBeforeMount) && nh(o, d, t), up(e, !0), s && rt) {
					let t = () => {
						e.subTree = _d(e), rt(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = _d(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && W(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					W(() => nh(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && al(d.vnode) && d.vnode.shapeFlag & 256) && e.a && W(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new mt(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => cs(u), up(e, !0), l();
	}, se = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, ff(e, t.props, r, n), sp(e, t.children, n), fn(), ds(e), pn();
	}, ce = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				de(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				ue(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && _e(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? de(l, d, n, r, i, a, o, s, c) : _e(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && D(d, n, r, i, a, o, s, c));
	}, ue = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? _m(t[p]) : gm(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? _e(e, a, o, !0, !1, f) : D(t, r, i, a, o, s, c, l, f);
	}, de = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? _m(t[u]) : gm(t[u]);
			if (dm(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? _m(t[p]) : gm(t[p]);
			if (dm(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? _m(t[u]) : gm(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) pe(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? _m(t[u]) : gm(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u], i;
				if (y >= b) pe(n, a, o, !0);
				else {
					if (n.key != null) i = g.get(n.key);
					else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && dm(n, t[_])) {
						i = _;
						break;
					}
					i === void 0 ? pe(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
				}
			}
			let w = x ? fp(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || hp(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? fe(n, r, p, 2) : _--);
			}
		}
	}, fe = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) fe(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, tt);
		else if (c === G) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) fe(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === nm) S(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[fc] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), W(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[fc];
					a._isLeaving && a[fc](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, pe = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (fn(), rl(s, null, n, e, !0), pn()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !al(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && nh(_, t, e), u & 6) ge(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && nc(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, tt, r) : l && !l.hasOnce && (a !== G || d > 0 && d & 64) ? _e(l, t, n, !1, !0) : (a === G && d & 384 || !i && u & 16) && _e(c, t, n), r && me(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && W(() => {
			_ && nh(_, t, e), h && nc(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, me = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === G;
		if (a && !i) {
			he(n, r);
			return;
		}
		if (t === nm) {
			C(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? gc(e) : e, c = () => {
			a ? m(n) && he(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (o && o.shapeFlag & 1 && i && !i.persisted) {
			let { leave: e, delayLeave: t } = i, n = o.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, he = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ge = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		mp(c), mp(l), r && A(r), i.stop(), a ? (a.flags |= 8, pe(o, e, t, n)) : o && (o.transition = e.vnode.transition, pe(o, e, t, n)), s && W(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, W(u, t);
	}, _e = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) pe(e[o], t, n, r, i);
	}, j = (e) => {
		if (e.shapeFlag & 6) return j(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[uc];
		return n ? h(n) : t;
	}, et = (e, t, n) => {
		ms(() => {
			e == null ? t._vnode && pe(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : ih);
	}, tt = {
		p: v,
		um: pe,
		m: fe,
		r: me,
		mt: ie,
		mc: D,
		pc: ce,
		pbc: te,
		n: j,
		o: e
	}, nt, rt;
	return i && ([nt, rt] = i(tt)), {
		render: et,
		hydrate: nt,
		createApp: ud(et, nt)
	};
}
function lp({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function up({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function dp(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = _m(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && dp(t, a)), a.type === em && (a.patchFlag === -1 && (a = i[e] = _m(a)), a.el = t.el), a.type === nm && (a = i[e] = _m(a), a.el = t.el, a.anchor = t.anchor), a.type === tm && !a.el && (a.el = t.el);
	}
}
function fp(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function pp(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : pp(t);
}
function mp(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function hp(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return hp(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? hp(n.activeBranch) : null;
}
var gp = (e) => e.__isSuspense, _p = /* @__PURE__ */ Symbol("_deferredEnter"), G = /* @__PURE__ */ Symbol.for("v-fgt"), em = /* @__PURE__ */ Symbol.for("v-txt"), tm = /* @__PURE__ */ Symbol.for("v-cmt"), nm = /* @__PURE__ */ Symbol.for("v-stc"), rm = [], im = null;
function K(e = !1) {
	rm.push(im = e ? null : []);
}
function am() {
	rm.pop(), im = rm[rm.length - 1] || null;
}
var om = 1;
function sm(e, t = !1) {
	om += e, e < 0 && im && t && (im.hasOnce = !0);
}
function cm(e) {
	return e.dynamicChildren = om > 0 ? im || n : null, am(), om > 0 && im && im.push(e), e;
}
function q(e, t, n, r, i, a) {
	return cm(J(e, t, n, r, i, a, !0));
}
function lm(e, t, n, r, i) {
	return cm(Y(e, t, n, r, i, !0));
}
function um(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function dm(e, t) {
	return e.type === t.type && e.key === t.key;
}
var fm = ({ key: e }) => e ?? null, pm = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ R(e) || h(e) ? {
	i: V,
	r: e,
	k: t,
	f: !!n
} : e);
function J(e, t = null, n = null, r = 0, i = null, a = e === G ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && fm(t),
		ref: t && pm(t),
		scopeId: _s,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: V
	};
	return s ? (eh(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), om > 0 && !o && im && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && im.push(c), c;
}
var Y = function(e, t = null, n = null, r = 0, i = null, a = !1) {
	var o;
	if (e && e !== au || (e = tm), um(e)) {
		let r = mm(e, t, !0);
		if (n && eh(r, n), om > 0 && !a && im) {
			let t = r.shapeFlag & 6 ? im.indexOf(e) : -1;
			t > -1 ? im[t] = r : im.push(r);
		}
		return r.patchFlag = -2, r;
	}
	if (o = e, h(o) && "__vccOpts" in o && (e = e.__vccOpts), t) {
		t = function(e) {
			return e ? /* @__PURE__ */ da(e) ? s({}, e) : uf(e) ? s({}, e[_h] || e) : e : null;
		}(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = he(e)), v(n) && (/* @__PURE__ */ da(n) && !d(n) && (n = s({}, n)), t.style = ue(n));
	}
	let c = g(e) ? 1 : gp(e) ? 128 : dc(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return J(e, t, n, r, i, c, a, !0);
};
function mm(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? th(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && fm(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(pm(t)) : [a, pm(t)] : pm(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== G ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && mm(e.ssContent),
		ssFallback: e.ssFallback && mm(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && hc(u, c.clone(u)), u;
}
function hm(e = " ", t = 0) {
	return Y(em, null, e, t);
}
function X(e = "", t = !1) {
	return t ? (K(), lm(tm, null, e)) : Y(tm, null, e);
}
function gm(e) {
	return e == null || typeof e == "boolean" ? Y(tm) : d(e) ? Y(G, null, e.slice()) : um(e) ? _m(e) : Y(em, null, String(e));
}
function _m(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : mm(e);
}
function eh(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), eh(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !uf(t) ? t._ctx = V : r === 3 && V && (V.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			eh(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: V
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [hm(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function th(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = he([t.class, r.class]));
		else if (e === "style") t.style = ue([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function nh(e, t, n, r = null) {
	ho(e, t, 7, [n, r]);
}
var rh = /* @__PURE__ */ cd(), ih = 0;
function ah(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || rh, o = {
		uid: ih++,
		vnode: e,
		type: i,
		parent: n,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new ut(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: n ? n.provides : Object.create(a.provides),
		ids: n ? n.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: gf(i, a),
		emitsOptions: hd(i, a),
		emit: null,
		emitted: null,
		propsDefaults: t,
		inheritAttrs: i.inheritAttrs,
		ctx: t,
		data: t,
		props: t,
		attrs: t,
		slots: t,
		refs: t,
		setupState: t,
		setupContext: null,
		suspense: r,
		suspenseId: r ? r.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = pd.bind(null, o), e.ce && e.ce(o), o;
}
var Z = null, oh = () => Z || V, sh, ch;
{
	let e = le(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	sh = t("__VUE_INSTANCE_SETTERS__", (e) => Z = e), ch = t("__VUE_SSR_SETTERS__", (e) => fh = e);
}
var lh = (e) => {
	let t = Z;
	return sh(e), e.scope.on(), () => {
		e.scope.off(), sh(t);
	};
}, uh = () => {
	Z && Z.scope.off(), sh(null);
};
function dh(e) {
	return e.vnode.shapeFlag & 4;
}
var fh = !1;
function ph(e, t = !1, n = !1) {
	t && ch(t);
	let { props: r, children: i } = e.vnode, a = dh(e);
	df(e, r, a, t), op(e, i, n || t);
	let o = a ? mh(e, t) : void 0;
	return t && ch(!1), o;
}
function mh(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, fu);
	let { setup: r } = n;
	if (r) {
		fn();
		let n = e.setupContext = r.length > 1 ? function(e) {
			return {
				attrs: new Proxy(e.attrs, eg),
				slots: e.slots,
				emit: e.emit,
				expose: (t) => {
					e.exposed = t || {};
				}
			};
		}(e) : null, i = lh(e), a = mo(r, e, 0, [e.props, n]), o = y(a);
		if (pn(), i(), (o || e.sp) && !al(e) && el(e), o) {
			if (a.then(uh, uh), t) return a.then((n) => {
				ch(!0);
				try {
					hh(e, n, t);
				} finally {
					ch(!1);
				}
			}).catch((t) => {
				go(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else hh(e, a, t);
	} else gh(e, t);
}
function hh(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = to(t)), gh(e, n);
}
function gh(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
	{
		let t = lh(e);
		fn();
		try {
			hu(e);
		} finally {
			pn(), t();
		}
	}
}
var _h = /* @__PURE__ */ Symbol(), eg = { get(e, t) {
	return F(e, "get", ""), t === _h ? e : e[t];
} };
function tg(e) {
	var t;
	return e.exposed ? e.exposeProxy ||= new Proxy(to((t = e.exposed, !u(t, "__v_skip") && Object.isExtensible(t) && ae(t, "__v_skip", !0), t)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in uu) return uu[n](e);
		},
		has(e, t) {
			return t in e || t in uu;
		}
	}) : e.proxy;
}
var Q = (e, t) => /* @__PURE__ */ oo(e, t, fh), ng = "3.5.48", rg = void 0, ig = typeof window < "u" && window.trustedTypes;
if (ig) try {
	rg = /* @__PURE__ */ ig.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var ag = rg ? (e) => rg.createHTML(e) : (e) => e, og = "http://www.w3.org/2000/svg", sg = "http://www.w3.org/1998/Math/MathML", cg = typeof document < "u" ? document : null, lg = cg && /* @__PURE__ */ cg.createElement("template"), ug = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? cg.createElementNS(og, e) : t === "mathml" ? cg.createElementNS(sg, e) : n ? cg.createElement(e, { is: n }) : cg.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => cg.createTextNode(e),
	createComment: (e) => cg.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => cg.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			lg.innerHTML = ag(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = lg.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, dg = /* @__PURE__ */ Symbol("_vtc"), fg = /* @__PURE__ */ Symbol("_vod"), pg = /* @__PURE__ */ Symbol("_vsh"), mg = /* @__PURE__ */ Symbol(""), hg = /(?:^|;)\s*display\s*:/;
function gg(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) {
			if (g(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? e_(r, t, "");
			}
			else for (let e in t) n[e] ?? e_(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? e_(r, i, "") : i_(e, i, !g(t) && t ? t[i] : void 0, o) || e_(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[mg];
			e && (n += ";" + e), r.cssText = n, a = hg.test(n);
		}
	} else t && e.removeAttribute("style");
	fg in e && (i && t === n || (e[fg] = a ? r.display : ""), e[pg] && (r.display = "none"));
}
var _g = /\s*!important$/;
function e_(e, t, n) {
	if (d(n)) n.forEach((n) => e_(e, t, n));
	else if (n ??= "", t.startsWith("--")) _g.test(n) ? e.setProperty(t, n.replace(_g, ""), "important") : e.setProperty(t, n);
	else {
		let r = r_(e, t);
		_g.test(n) ? e.setProperty(k(r), n.replace(_g, ""), "important") : e[r] = n;
	}
}
var t_ = [
	"Webkit",
	"Moz",
	"ms"
], n_ = {};
function r_(e, t) {
	let n = n_[t];
	if (n) return n;
	let r = O(t);
	if (r !== "filter" && r in e) return n_[t] = r;
	r = ne(r);
	for (let n = 0; n < t_.length; n++) {
		let i = t_[n] + r;
		if (i in e) return n_[t] = i;
	}
	return t;
}
function i_(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var a_ = "http://www.w3.org/1999/xlink";
function o_(e, t, n, r, i, a = j(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(a_, t.slice(6, t.length)) : e.setAttributeNS(a_, t, n) : n == null || a && !et(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function s_(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? ag(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = et(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
var c_ = /* @__PURE__ */ Symbol("_vei");
function l_(e, t, n, r, i = null) {
	let a = e[c_] || (e[c_] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = f_(t);
		r ? function(e, t, n, r) {
			e.addEventListener(t, n, r);
		}(e, n, a[t] = g_(r, i), s) : o && (function(e, t, n, r) {
			e.removeEventListener(t, n, r);
		}(e, n, o, s), a[t] = void 0);
	}
}
var u_ = /(Once|Passive|Capture)$/, d_ = /^on:?(?:Once|Passive|Capture)$/;
function f_(e) {
	let t, n;
	for (; (n = e.match(u_)) && !d_.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : k(e.slice(2)), t];
}
var p_ = 0, m_ = /* @__PURE__ */ Promise.resolve(), h_ = () => p_ ||= (m_.then(() => p_ = 0), Date.now());
function g_(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (d(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && ho(e, t, 5, a);
			}
		} else ho(r, t, 5, [e]);
	};
	return n.value = e, n.attached = h_(), n;
}
var __ = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, e1 = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? function(e, t, n) {
		let r = e[dg];
		r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
	}(e, r, c) : t === "style" ? gg(e, n, r) : a(t) ? o(t) || l_(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : t1(e, t, r, c)) ? (s_(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || o_(e, t, r, c, s, t !== "value")) : e._isVueCE && (n1(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? s_(e, O(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), o_(e, t, r, c));
};
function t1(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && __(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return __(t) && g(n) ? !1 : t in e;
}
function n1(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = O(t);
	return Array.isArray(n) ? n.some((e) => O(e) === r) : Object.keys(n).some((e) => O(e) === r);
}
var r1 = {}, i1 = typeof HTMLElement < "u" ? HTMLElement : class {}, a1 = class e extends i1 {
	constructor(e, t = {}, n = f1) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== f1 ? this._root = this.shadowRoot : e.shadowRoot === !1 ? this._root = this : (this.attachShadow(s({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot);
	}
	connectedCallback() {
		if (!this.isConnected) return;
		!this.shadowRoot && !this._resolved && this._parseSlots(), this._connected = !0;
		let t = this;
		for (; t &&= t.assignedSlot || t.parentNode || t.host;) if (t instanceof e) {
			this._parent = t;
			break;
		}
		this._instance || (this._resolved ? this._mount(this._def) : t && t._pendingResolve ? this._pendingResolve = t._pendingResolve.then(() => {
			if (this._pendingResolve = void 0, this.isConnected) return this._resolveDef();
		}) : this._resolveDef());
	}
	_setParent(e = this._parent) {
		e && (this._instance.parent = e._instance, this._inheritParentContext(e));
	}
	_inheritParentContext(e = this._parent) {
		e && this._app && Object.setPrototypeOf(this._app._context.provides, e._instance.provides);
	}
	disconnectedCallback() {
		this._connected = !1, os(() => {
			this._connected || (this._ob &&= (this._ob.disconnect(), null), this._app && this._app.unmount(), this._instance && (this._instance.ce = void 0), this._app = this._instance = null, this._teleportTargets &&= (this._teleportTargets.clear(), void 0));
		});
	}
	_processMutations(e) {
		for (let t of e) this._setAttr(t.attributeName);
	}
	_resolveDef() {
		if (this._pendingResolve) return this._pendingResolve;
		for (let e = 0; e < this.attributes.length; e++) this._setAttr(this.attributes[e].name);
		this._ob = new MutationObserver(this._processMutations.bind(this)), this._ob.observe(this, { attributes: !0 });
		let e = (e, t = !1) => {
			this._resolved = !0, this._pendingResolve = void 0;
			let { props: n, styles: r } = e, i;
			if (n && !d(n)) for (let e in n) {
				let t = n[e];
				(t === Number || t && t.type === Number) && (e in this._props && (this._props[e] = se(this._props[e])), (i ||= /* @__PURE__ */ Object.create(null))[O(e)] = !0);
			}
			this._numberProps = i, this._resolveProps(e), this.shadowRoot && this._applyStyles(r), this._connected && this._mount(e);
		}, t = this._def.__asyncLoader;
		if (t) return this._pendingResolve = t().then((t) => {
			t.configureApp = this._def.configureApp, e(this._def = t, !0);
		}), this._pendingResolve;
		e(this._def);
	}
	_mount(e) {
		this._app = this._createApp(e), this._inheritParentContext(), e.configureApp && e.configureApp(this._app), this._app._ceVNode = this._createVNode(), this._app.mount(this._root);
		let t = this._instance && this._instance.exposed;
		if (t) for (let e in t) u(this, e) || Object.defineProperty(this, e, { get: () => _a(t[e]) });
	}
	_resolveProps(e) {
		let { props: t } = e, n = d(t) ? t : Object.keys(t || {});
		for (let e of Object.keys(this)) e[0] !== "_" && n.includes(e) && this._setProp(e, this[e]);
		for (let e of n.map(O)) Object.defineProperty(this, e, {
			get() {
				return this._getProp(e);
			},
			set(t) {
				this._setProp(e, t, !0, !this._patching);
			}
		});
	}
	_setAttr(e) {
		if (e.startsWith("data-v-")) return;
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : r1, r = O(e);
		t && this._numberProps && this._numberProps[r] && (n = se(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === r1 ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(k(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(k(e), t + "") : t || this.removeAttribute(k(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), d1(e, this._root);
	}
	_createVNode() {
		let e = {};
		this.shadowRoot || (e.onVnodeMounted = e.onVnodeUpdated = this._renderSlots.bind(this));
		let t = Y(this._def, s(e, this._props));
		return this._instance || (t.ce = (e) => {
			this._instance = e, e.ce = this, e.isCE = !0;
			let t = (e, t) => {
				this.dispatchEvent(new CustomEvent(e, C(t[0]) ? s({ detail: t }, t[0]) : { detail: t }));
			};
			e.emit = (e, ...n) => {
				t(e, n), k(e) !== e && t(k(e), n);
			}, this._setParent();
		}), t;
	}
	_applyStyles(e, t, n) {
		if (!e) return;
		if (t) {
			if (t === this._def || this._styleChildren.has(t)) return;
			this._styleChildren.add(t);
		}
		let r = this._nonce, i = this.shadowRoot, a = n ? this._getStyleAnchor(n) || this._getStyleAnchor(this._def) : this._getRootStyleInsertionAnchor(i), o = null;
		for (let s = e.length - 1; s >= 0; s--) {
			let c = document.createElement("style");
			r && c.setAttribute("nonce", r), c.textContent = e[s], i.insertBefore(c, o || a), o = c, s === 0 && (n || this._styleAnchors.set(this._def, c), t && this._styleAnchors.set(t, c));
		}
	}
	_getStyleAnchor(e) {
		if (!e) return null;
		let t = this._styleAnchors.get(e);
		return t && t.parentNode === this.shadowRoot ? t : (t && this._styleAnchors.delete(e), null);
	}
	_getRootStyleInsertionAnchor(e) {
		for (let t = 0; t < e.childNodes.length; t++) {
			let n = e.childNodes[t];
			if (!(n instanceof HTMLStyleElement)) return n;
		}
		return null;
	}
	_parseSlots() {
		let e = this._slots = {}, t;
		for (; t = this.firstChild;) {
			let n = t.nodeType === 1 && t.getAttribute("slot") || "default";
			(e[n] || (e[n] = [])).push(t), this.removeChild(t);
		}
	}
	_renderSlots() {
		let e = this._getSlots(), t = this._instance.type.__scopeId;
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = r.getAttribute("name") || "default", a = this._slots[i], o = r.parentNode;
			if (a) for (let e of a) {
				if (t && e.nodeType === 1) {
					let n = t + "-s", r = document.createTreeWalker(e, 1), i;
					for (e.setAttribute(n, ""); i = r.nextNode();) i.setAttribute(n, "");
				}
				o.insertBefore(e, r);
			}
			else for (; r.firstChild;) o.insertBefore(r.firstChild, r);
			o.removeChild(r);
		}
	}
	_getSlots() {
		let e = [this];
		this._teleportTargets && e.push(...this._teleportTargets);
		let t = /* @__PURE__ */ new Set();
		for (let n of e) {
			let e = n.querySelectorAll("slot");
			for (let n = 0; n < e.length; n++) t.add(e[n]);
		}
		return Array.from(t);
	}
	_injectChildStyle(e, t) {
		this._applyStyles(e.styles, e, t);
	}
	_beginPatch() {
		this._patching = !0, this._dirty = !1;
	}
	_endPatch() {
		this._patching = !1, this._dirty && this._instance && this._update();
	}
	_hasShadowRoot() {
		return this._def.shadowRoot !== !1;
	}
	_removeChildStyle(e) {}
}, o1 = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, s1 = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join("."), i = n[r];
	if (i) return i;
	let a = t.some((e) => e === "left" || e === "right");
	return n[r] = ((n) => {
		if (!("key" in n)) return a ? e(n) : void 0;
		let r = k(n.key);
		if (t.some((e) => e === r || o1[e] === r)) return e(n);
	});
}, c1 = /* @__PURE__ */ s({ patchProp: e1 }, ug), l1;
function u1() {
	return l1 ||= function(e) {
		return cp(e);
	}(c1);
}
var d1 = ((...e) => {
	u1().render(...e);
}), f1 = ((...e) => {
	let t = u1().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = g(e) ? document.querySelector(e) : e;
		if (!r) return;
		let i = t._component;
		h(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, p1(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function p1(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
// node_modules/d3-array/dist/d3-array.mjs
function m1(e, t) {
	return e == null || t == null ? NaN : e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function h1(e, t) {
	return e == null || t == null ? NaN : t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
}
function g1(e) {
	let t, n, r;
	e.length === 2 ? (t = e === m1 || e === h1 ? e : _1, r = n = e) : (t = m1, n = (t, n) => m1(e(t), n), r = (t, n) => e(t) - n);
	function i(e, r, i = 0, a = e.length) {
		if (i < a) {
			if (t(r, r) !== 0) return a;
			do {
				let t = i + a >>> 1;
				n(e[t], r) < 0 ? i = t + 1 : a = t;
			} while (i < a);
		}
		return i;
	}
	return {
		left: i,
		center: function(e, t, n = 0, a = e.length) {
			let o = i(e, t, n, a - 1);
			return o > n && r(e[o - 1], t) > -r(e[o], t) ? o - 1 : o;
		},
		right: function(e, r, i = 0, a = e.length) {
			if (i < a) {
				if (t(r, r) !== 0) return a;
				do {
					let t = i + a >>> 1;
					n(e[t], r) <= 0 ? i = t + 1 : a = t;
				} while (i < a);
			}
			return i;
		}
	};
}
function _1() {
	return 0;
}
var e0 = g1(m1), t0 = e0.right;
e0.left, g1(function(e) {
	return e === null ? NaN : +e;
}).center;
var n0 = Math.sqrt(50), r0 = Math.sqrt(10), i0 = Math.sqrt(2);
function a0(e, t, n) {
	let r = (t - e) / Math.max(0, n), i = Math.floor(Math.log10(r)), a = r / 10 ** i, o = a >= n0 ? 10 : a >= r0 ? 5 : a >= i0 ? 2 : 1, s, c, l;
	return i < 0 ? (l = 10 ** -i / o, s = Math.round(e * l), c = Math.round(t * l), s / l < e && ++s, c / l > t && --c, l = -l) : (l = 10 ** i * o, s = Math.round(e / l), c = Math.round(t / l), s * l < e && ++s, c * l > t && --c), c < s && .5 <= n && n < 2 ? a0(e, t, n * 2) : [
		s,
		c,
		l
	];
}
function o0(e, t, n) {
	if (t = +t, e = +e, !((n = +n) > 0)) return [];
	if (e === t) return [e];
	let r = t < e, [i, a, o] = r ? a0(t, e, n) : a0(e, t, n);
	if (!(a >= i)) return [];
	let s = a - i + 1, c = Array(s);
	if (r) {
		if (o < 0) for (let e = 0; e < s; ++e) c[e] = (a - e) / -o;
		else for (let e = 0; e < s; ++e) c[e] = (a - e) * o;
	} else if (o < 0) for (let e = 0; e < s; ++e) c[e] = (i + e) / -o;
	else for (let e = 0; e < s; ++e) c[e] = (i + e) * o;
	return c;
}
function s0(e, t, n) {
	return t = +t, e = +e, n = +n, a0(e, t, n)[2];
}
// node_modules/d3-color/dist/d3-color.mjs
function c0(e, t, n) {
	e.prototype = t.prototype = n, n.constructor = e;
}
function l0(e, t) {
	var n = Object.create(e.prototype);
	for (var r in t) n[r] = t[r];
	return n;
}
function u0() {}
var d0 = .7, f0 = 1 / d0, p0 = "\\s*([+-]?\\d+)\\s*", m0 = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", h0 = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", g0 = /^#([0-9a-f]{3,8})$/, _0 = RegExp(`^rgb\\(${p0},${p0},${p0}\\)$`), ev = RegExp(`^rgb\\(${h0},${h0},${h0}\\)$`), tv = RegExp(`^rgba\\(${p0},${p0},${p0},${m0}\\)$`), nv = RegExp(`^rgba\\(${h0},${h0},${h0},${m0}\\)$`), rv = RegExp(`^hsl\\(${m0},${h0},${h0}\\)$`), iv = RegExp(`^hsla\\(${m0},${h0},${h0},${m0}\\)$`), av = {
	aliceblue: 0xf0f8ff,
	antiquewhite: 0xfaebd7,
	aqua: 65535,
	aquamarine: 8388564,
	azure: 0xf0ffff,
	beige: 0xf5f5dc,
	bisque: 0xffe4c4,
	black: 0,
	blanchedalmond: 0xffebcd,
	blue: 255,
	blueviolet: 9055202,
	brown: 0xa52a2a,
	burlywood: 0xdeb887,
	cadetblue: 6266528,
	chartreuse: 8388352,
	chocolate: 0xd2691e,
	coral: 0xff7f50,
	cornflowerblue: 6591981,
	cornsilk: 0xfff8dc,
	crimson: 0xdc143c,
	cyan: 65535,
	darkblue: 139,
	darkcyan: 35723,
	darkgoldenrod: 0xb8860b,
	darkgray: 0xa9a9a9,
	darkgreen: 25600,
	darkgrey: 0xa9a9a9,
	darkkhaki: 0xbdb76b,
	darkmagenta: 9109643,
	darkolivegreen: 5597999,
	darkorange: 0xff8c00,
	darkorchid: 0x9932cc,
	darkred: 9109504,
	darksalmon: 0xe9967a,
	darkseagreen: 9419919,
	darkslateblue: 4734347,
	darkslategray: 3100495,
	darkslategrey: 3100495,
	darkturquoise: 52945,
	darkviolet: 9699539,
	deeppink: 0xff1493,
	deepskyblue: 49151,
	dimgray: 6908265,
	dimgrey: 6908265,
	dodgerblue: 2003199,
	firebrick: 0xb22222,
	floralwhite: 0xfffaf0,
	forestgreen: 2263842,
	fuchsia: 0xff00ff,
	gainsboro: 0xdcdcdc,
	ghostwhite: 0xf8f8ff,
	gold: 0xffd700,
	goldenrod: 0xdaa520,
	gray: 8421504,
	green: 32768,
	greenyellow: 0xadff2f,
	grey: 8421504,
	honeydew: 0xf0fff0,
	hotpink: 0xff69b4,
	indianred: 0xcd5c5c,
	indigo: 4915330,
	ivory: 0xfffff0,
	khaki: 0xf0e68c,
	lavender: 0xe6e6fa,
	lavenderblush: 0xfff0f5,
	lawngreen: 8190976,
	lemonchiffon: 0xfffacd,
	lightblue: 0xadd8e6,
	lightcoral: 0xf08080,
	lightcyan: 0xe0ffff,
	lightgoldenrodyellow: 0xfafad2,
	lightgray: 0xd3d3d3,
	lightgreen: 9498256,
	lightgrey: 0xd3d3d3,
	lightpink: 0xffb6c1,
	lightsalmon: 0xffa07a,
	lightseagreen: 2142890,
	lightskyblue: 8900346,
	lightslategray: 7833753,
	lightslategrey: 7833753,
	lightsteelblue: 0xb0c4de,
	lightyellow: 0xffffe0,
	lime: 65280,
	limegreen: 3329330,
	linen: 0xfaf0e6,
	magenta: 0xff00ff,
	maroon: 8388608,
	mediumaquamarine: 6737322,
	mediumblue: 205,
	mediumorchid: 0xba55d3,
	mediumpurple: 9662683,
	mediumseagreen: 3978097,
	mediumslateblue: 8087790,
	mediumspringgreen: 64154,
	mediumturquoise: 4772300,
	mediumvioletred: 0xc71585,
	midnightblue: 1644912,
	mintcream: 0xf5fffa,
	mistyrose: 0xffe4e1,
	moccasin: 0xffe4b5,
	navajowhite: 0xffdead,
	navy: 128,
	oldlace: 0xfdf5e6,
	olive: 8421376,
	olivedrab: 7048739,
	orange: 0xffa500,
	orangered: 0xff4500,
	orchid: 0xda70d6,
	palegoldenrod: 0xeee8aa,
	palegreen: 0x98fb98,
	paleturquoise: 0xafeeee,
	palevioletred: 0xdb7093,
	papayawhip: 0xffefd5,
	peachpuff: 0xffdab9,
	peru: 0xcd853f,
	pink: 0xffc0cb,
	plum: 0xdda0dd,
	powderblue: 0xb0e0e6,
	purple: 8388736,
	rebeccapurple: 6697881,
	red: 0xff0000,
	rosybrown: 0xbc8f8f,
	royalblue: 4286945,
	saddlebrown: 9127187,
	salmon: 0xfa8072,
	sandybrown: 0xf4a460,
	seagreen: 3050327,
	seashell: 0xfff5ee,
	sienna: 0xa0522d,
	silver: 0xc0c0c0,
	skyblue: 8900331,
	slateblue: 6970061,
	slategray: 7372944,
	slategrey: 7372944,
	snow: 0xfffafa,
	springgreen: 65407,
	steelblue: 4620980,
	tan: 0xd2b48c,
	teal: 32896,
	thistle: 0xd8bfd8,
	tomato: 0xff6347,
	turquoise: 4251856,
	violet: 0xee82ee,
	wheat: 0xf5deb3,
	white: 0xffffff,
	whitesmoke: 0xf5f5f5,
	yellow: 0xffff00,
	yellowgreen: 0x9acd32
};
c0(u0, cv, {
	copy(e) {
		return Object.assign(new this.constructor(), this, e);
	},
	displayable() {
		return this.rgb().displayable();
	},
	hex: ov,
	formatHex: ov,
	formatHex8: function() {
		return this.rgb().formatHex8();
	},
	formatHsl: function() {
		return ty(this).formatHsl();
	},
	formatRgb: sv,
	toString: sv
});
function ov() {
	return this.rgb().formatHex();
}
function sv() {
	return this.rgb().formatRgb();
}
function cv(e) {
	var t, n;
	return e = (e + "").trim().toLowerCase(), (t = g0.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? lv(t) : n === 3 ? new $(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? uv(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? uv(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = _0.exec(e)) ? new $(t[1], t[2], t[3], 1) : (t = ev.exec(e)) ? new $(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = tv.exec(e)) ? uv(t[1], t[2], t[3], t[4]) : (t = nv.exec(e)) ? uv(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = rv.exec(e)) ? ey(t[1], t[2] / 100, t[3] / 100, 1) : (t = iv.exec(e)) ? ey(t[1], t[2] / 100, t[3] / 100, t[4]) : av.hasOwnProperty(e) ? lv(av[e]) : e === "transparent" ? new $(NaN, NaN, NaN, 0) : null;
}
function lv(e) {
	return new $(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function uv(e, t, n, r) {
	return r <= 0 && (e = t = n = NaN), new $(e, t, n, r);
}
function dv(e) {
	return e instanceof u0 || (e = cv(e)), e ? (e = e.rgb(), new $(e.r, e.g, e.b, e.opacity)) : new $();
}
function fv(e, t, n, r) {
	return arguments.length === 1 ? dv(e) : new $(e, t, n, r ?? 1);
}
function $(e, t, n, r) {
	this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
c0($, fv, l0(u0, {
	brighter(e) {
		return e = e == null ? f0 : f0 ** +e, new $(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? d0 : d0 ** +e, new $(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	rgb() {
		return this;
	},
	clamp() {
		return new $(gv(this.r), gv(this.g), gv(this.b), hv(this.opacity));
	},
	displayable() {
		return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
	},
	hex: pv,
	formatHex: pv,
	formatHex8: function() {
		return `#${_v(this.r)}${_v(this.g)}${_v(this.b)}${_v((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
	},
	formatRgb: mv,
	toString: mv
}));
function pv() {
	return `#${_v(this.r)}${_v(this.g)}${_v(this.b)}`;
}
function mv() {
	let e = hv(this.opacity);
	return `${e === 1 ? "rgb(" : "rgba("}${gv(this.r)}, ${gv(this.g)}, ${gv(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function hv(e) {
	return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function gv(e) {
	return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function _v(e) {
	return ((e = gv(e)) < 16 ? "0" : "") + e.toString(16);
}
function ey(e, t, n, r) {
	return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new ny(e, t, n, r);
}
function ty(e) {
	if (e instanceof ny) return new ny(e.h, e.s, e.l, e.opacity);
	if (e instanceof u0 || (e = cv(e)), !e) return new ny();
	if (e instanceof ny) return e;
	e = e.rgb();
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = Math.min(t, n, r), a = Math.max(t, n, r), o = NaN, s = a - i, c = (a + i) / 2;
	return s ? (o = t === a ? (n - r) / s + (n < r) * 6 : n === a ? (r - t) / s + 2 : (t - n) / s + 4, s /= c < .5 ? a + i : 2 - a - i, o *= 60) : s = c > 0 && c < 1 ? 0 : o, new ny(o, s, c, e.opacity);
}
function ny(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
c0(ny, function(e, t, n, r) {
	return arguments.length === 1 ? ty(e) : new ny(e, t, n, r ?? 1);
}, l0(u0, {
	brighter(e) {
		return e = e == null ? f0 : f0 ** +e, new ny(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? d0 : d0 ** +e, new ny(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < .5 ? n : 1 - n) * t, i = 2 * n - r;
		return new $(ay(e >= 240 ? e - 240 : e + 120, i, r), ay(e, i, r), ay(e < 120 ? e + 240 : e - 120, i, r), this.opacity);
	},
	clamp() {
		return new ny(ry(this.h), iy(this.s), iy(this.l), hv(this.opacity));
	},
	displayable() {
		return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
	},
	formatHsl() {
		let e = hv(this.opacity);
		return `${e === 1 ? "hsl(" : "hsla("}${ry(this.h)}, ${iy(this.s) * 100}%, ${iy(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
	}
}));
function ry(e) {
	return (e = (e || 0) % 360) < 0 ? e + 360 : e;
}
function iy(e) {
	return Math.max(0, Math.min(1, e || 0));
}
function ay(e, t, n) {
	return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
var oy = Math.PI / 180, sy = 180 / Math.PI, cy = 18, ly = .96422, uy = 1, dy = .82521, fy = 4 / 29, py = 6 / 29, my = 3 * py * py, hy = py * py * py;
function gy(e) {
	if (e instanceof _y) return new _y(e.l, e.a, e.b, e.opacity);
	if (e instanceof a2) return o2(e);
	e instanceof $ || (e = dv(e));
	var t = r2(e.r), n = r2(e.g), r = r2(e.b), i = e2((.2225045 * t + .7168786 * n + .0606169 * r) / uy), a, o;
	return t === n && n === r ? a = o = i : (a = e2((.4360747 * t + .3850649 * n + .1430804 * r) / ly), o = e2((.0139322 * t + .0971045 * n + .7141733 * r) / dy)), new _y(116 * i - 16, 500 * (a - i), 200 * (i - o), e.opacity);
}
function _y(e, t, n, r) {
	this.l = +e, this.a = +t, this.b = +n, this.opacity = +r;
}
c0(_y, function(e, t, n, r) {
	return arguments.length === 1 ? gy(e) : new _y(e, t, n, r ?? 1);
}, l0(u0, {
	brighter(e) {
		return new _y(this.l + cy * (e ?? 1), this.a, this.b, this.opacity);
	},
	darker(e) {
		return new _y(this.l - cy * (e ?? 1), this.a, this.b, this.opacity);
	},
	rgb() {
		var e = (this.l + 16) / 116, t = isNaN(this.a) ? e : e + this.a / 500, n = isNaN(this.b) ? e : e - this.b / 200;
		return t = ly * t2(t), e = uy * t2(e), n = dy * t2(n), new $(n2(3.1338561 * t - 1.6168667 * e - .4906146 * n), n2(-.9787684 * t + 1.9161415 * e + .033454 * n), n2(.0719453 * t - .2289914 * e + 1.4052427 * n), this.opacity);
	}
}));
function e2(e) {
	return e > hy ? e ** (1 / 3) : e / my + fy;
}
function t2(e) {
	return e > py ? e * e * e : my * (e - fy);
}
function n2(e) {
	return 255 * (e <= .0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - .055);
}
function r2(e) {
	return (e /= 255) <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
}
function i2(e) {
	if (e instanceof a2) return new a2(e.h, e.c, e.l, e.opacity);
	if (e instanceof _y || (e = gy(e)), e.a === 0 && e.b === 0) return new a2(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
	var t = Math.atan2(e.b, e.a) * sy;
	return new a2(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function a2(e, t, n, r) {
	this.h = +e, this.c = +t, this.l = +n, this.opacity = +r;
}
function o2(e) {
	if (isNaN(e.h)) return new _y(e.l, 0, 0, e.opacity);
	var t = e.h * oy;
	return new _y(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
c0(a2, function(e, t, n, r) {
	return arguments.length === 1 ? i2(e) : new a2(e, t, n, r ?? 1);
}, l0(u0, {
	brighter(e) {
		return new a2(this.h, this.c, this.l + cy * (e ?? 1), this.opacity);
	},
	darker(e) {
		return new a2(this.h, this.c, this.l - cy * (e ?? 1), this.opacity);
	},
	rgb() {
		return o2(this).rgb();
	}
}));
var s2 = -.14861, c2 = 1.78277, l2 = -.29227, u2 = -.90649, d2 = 1.97294, f2 = d2 * u2, p2 = d2 * c2, m2 = c2 * l2 - u2 * s2;
function h2(e) {
	if (e instanceof _2) return new _2(e.h, e.s, e.l, e.opacity);
	e instanceof $ || (e = dv(e));
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = (m2 * r + f2 * t - p2 * n) / (m2 + f2 - p2), a = r - i, o = (d2 * (n - i) - l2 * a) / u2, s = Math.sqrt(o * o + a * a) / (d2 * i * (1 - i)), c = s ? Math.atan2(o, a) * sy - 120 : NaN;
	return new _2(c < 0 ? c + 360 : c, s, i, e.opacity);
}
function g2(e, t, n, r) {
	return arguments.length === 1 ? h2(e) : new _2(e, t, n, r ?? 1);
}
function _2(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
c0(_2, g2, l0(u0, {
	brighter(e) {
		return e = e == null ? f0 : f0 ** +e, new _2(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? d0 : d0 ** +e, new _2(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = isNaN(this.h) ? 0 : (this.h + 120) * oy, t = +this.l, n = isNaN(this.s) ? 0 : this.s * t * (1 - t), r = Math.cos(e), i = Math.sin(e);
		return new $(255 * (t + n * (s2 * r + c2 * i)), 255 * (t + n * (l2 * r + u2 * i)), 255 * (t + d2 * r * n), this.opacity);
	}
}));
var e4 = (e) => () => e;
function t4(e, t) {
	return function(n) {
		return e + n * t;
	};
}
function n4(e) {
	return (e = +e) == 1 ? r4 : function(t, n) {
		return n - t ? function(e, t, n) {
			return e **= +n, t = t ** +n - e, n = 1 / n, function(r) {
				return (e + r * t) ** +n;
			};
		}(t, n, e) : e4(isNaN(t) ? n : t);
	};
}
function r4(e, t) {
	var n = t - e;
	return n ? t4(e, n) : e4(isNaN(e) ? t : e);
}
var i4 = (function e(t) {
	var n = n4(t);
	function r(e, t) {
		var r = n((e = fv(e)).r, (t = fv(t)).r), i = n(e.g, t.g), a = n(e.b, t.b), o = r4(e.opacity, t.opacity);
		return function(t) {
			return e.r = r(t), e.g = i(t), e.b = a(t), e.opacity = o(t), e + "";
		};
	}
	return r.gamma = e, r;
})(1);
function a4(e, t) {
	t ||= [];
	var n = e ? Math.min(t.length, e.length) : 0, r = t.slice(), i;
	return function(a) {
		for (i = 0; i < n; ++i) r[i] = e[i] * (1 - a) + t[i] * a;
		return r;
	};
}
function o4(e, t) {
	for (var n = t ? t.length : 0, r = e ? Math.min(n, e.length) : 0, i = Array(r), a = Array(n), o = 0; o < r; ++o) i[o] = p4(e[o], t[o]);
	for (; o < n; ++o) a[o] = t[o];
	return function(e) {
		for (o = 0; o < r; ++o) a[o] = i[o](e);
		return a;
	};
}
function s4(e, t) {
	var n = /* @__PURE__ */ new Date();
	return e = +e, t = +t, function(r) {
		return n.setTime(e * (1 - r) + t * r), n;
	};
}
function c4(e, t) {
	return e = +e, t = +t, function(n) {
		return e * (1 - n) + t * n;
	};
}
function l4(e, t) {
	var n = {}, r = {}, i;
	for (i in typeof e == "object" && e || (e = {}), typeof t == "object" && t || (t = {}), t) i in e ? n[i] = p4(e[i], t[i]) : r[i] = t[i];
	return function(e) {
		for (i in n) r[i] = n[i](e);
		return r;
	};
}
var u4 = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, d4 = new RegExp(u4.source, "g");
function f4(e, t) {
	var n = u4.lastIndex = d4.lastIndex = 0, r, i, a, o = -1, s = [], c = [];
	for (e += "", t += ""; (r = u4.exec(e)) && (i = d4.exec(t));) (a = i.index) > n && (a = t.slice(n, a), s[o] ? s[o] += a : s[++o] = a), (r = r[0]) === (i = i[0]) ? s[o] ? s[o] += i : s[++o] = i : (s[++o] = null, c.push({
		i: o,
		x: c4(r, i)
	})), n = d4.lastIndex;
	return n < t.length && (a = t.slice(n), s[o] ? s[o] += a : s[++o] = a), s.length < 2 ? c[0] ? function(e) {
		return function(t) {
			return e(t) + "";
		};
	}(c[0].x) : function(e) {
		return function() {
			return e;
		};
	}(t) : (t = c.length, function(e) {
		for (var n = 0, r; n < t; ++n) s[(r = c[n]).i] = r.x(e);
		return s.join("");
	});
}
function p4(e, t) {
	var n, r = typeof t, i;
	return t == null || r === "boolean" ? e4(t) : (r === "number" ? c4 : r === "string" ? (i = cv(t)) ? (t = i, i4) : f4 : t instanceof cv ? i4 : t instanceof Date ? s4 : (n = t, ArrayBuffer.isView(n) && !(n instanceof DataView) ? a4 : Array.isArray(t) ? o4 : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? l4 : c4))(e, t);
}
function m4(e, t) {
	return e = +e, t = +t, function(n) {
		return Math.round(e * (1 - n) + t * n);
	};
}
var h4 = 1e-12;
function g4(e) {
	return ((e = Math.exp(e)) + 1 / e) / 2;
}
(function e(t, n, r) {
	function i(e, i) {
		var a = e[0], o = e[1], s = e[2], c = i[0], l = i[1], u = i[2], d = c - a, f = l - o, p = d * d + f * f, m, h;
		if (p < h4) h = Math.log(u / s) / t, m = function(e) {
			return [
				a + e * d,
				o + e * f,
				s * Math.exp(t * e * h)
			];
		};
		else {
			var g = Math.sqrt(p), _ = (u * u - s * s + r * p) / (2 * s * n * g), v = (u * u - s * s - r * p) / (2 * u * n * g), y = Math.log(Math.sqrt(_ * _ + 1) - _);
			h = (Math.log(Math.sqrt(v * v + 1) - v) - y) / t, m = function(e) {
				var r = e * h, i = g4(y), c = s / (n * g) * (i * function(e) {
					return ((e = Math.exp(2 * e)) - 1) / (e + 1);
				}(t * r + y) - function(e) {
					return ((e = Math.exp(e)) - 1 / e) / 2;
				}(y));
				return [
					a + c * d,
					o + c * f,
					s * i / g4(t * r + y)
				];
			};
		}
		return m.duration = Math.abs(h) * 1e3 * t / Math.SQRT2, m;
	}
	return i.rho = function(t) {
		var n = Math.max(.001, +t), r = n * n;
		return e(n, r, r * r);
	}, i;
})(Math.SQRT2, 2, 4);
function _4(e) {
	return (function t(n) {
		n = +n;
		function r(t, r) {
			var i = e((t = g2(t)).h, (r = g2(r)).h), a = r4(t.s, r.s), o = r4(t.l, r.l), s = r4(t.opacity, r.opacity);
			return function(e) {
				return t.h = i(e), t.s = a(e), t.l = o(e ** +n), t.opacity = s(e), t + "";
			};
		}
		return r.gamma = t, r;
	})(1);
}
_4(function(e, t) {
	var n = t - e;
	return n ? t4(e, n > 180 || n < -180 ? n - 360 * Math.round(n / 360) : n) : e4(isNaN(e) ? t : e);
}), _4(r4);
function e3(e, t) {
	if (!isFinite(e) || e === 0) return null;
	var n = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf("e"), r = e.slice(0, n);
	return [r.length > 1 ? r[0] + r.slice(2) : r, +e.slice(n + 1)];
}
function t3(e) {
	return (e = e3(Math.abs(e))) ? e[1] : NaN;
}
function n3(e, t) {
	return function(n, r) {
		for (var i = n.length, a = [], o = 0, s = e[0], c = 0; i > 0 && s > 0 && (c + s + 1 > r && (s = Math.max(1, r - c)), a.push(n.substring(i -= s, i + s)), !((c += s + 1) > r));) s = e[o = (o + 1) % e.length];
		return a.reverse().join(t);
	};
}
var r3 = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function i3(e) {
	if (!(t = r3.exec(e))) throw Error("invalid format: " + e);
	var t;
	return new a3({
		fill: t[1],
		align: t[2],
		sign: t[3],
		symbol: t[4],
		zero: t[5],
		width: t[6],
		comma: t[7],
		precision: t[8] && t[8].slice(1),
		trim: t[9],
		type: t[10]
	});
}
i3.prototype = a3.prototype;
function a3(e) {
	this.fill = e.fill === void 0 ? " " : e.fill + "", this.align = e.align === void 0 ? ">" : e.align + "", this.sign = e.sign === void 0 ? "-" : e.sign + "", this.symbol = e.symbol === void 0 ? "" : e.symbol + "", this.zero = !!e.zero, this.width = e.width === void 0 ? void 0 : +e.width, this.comma = !!e.comma, this.precision = e.precision === void 0 ? void 0 : +e.precision, this.trim = !!e.trim, this.type = e.type === void 0 ? "" : e.type + "";
}
a3.prototype.toString = function() {
	return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function o3(e) {
	e: for (var t = e.length, n = 1, r = -1, i; n < t; ++n) switch (e[n]) {
		case ".":
			r = i = n;
			break;
		case "0":
			r === 0 && (r = n), i = n;
			break;
		default:
			if (!+e[n]) break e;
			r > 0 && (r = 0);
	}
	return r > 0 ? e.slice(0, r) + e.slice(i + 1) : e;
}
var s3;
function c3(e, t) {
	var n = e3(e, t);
	if (!n) return e + "";
	var r = n[0], i = n[1];
	return i < 0 ? "0." + Array(-i).join("0") + r : r.length > i + 1 ? r.slice(0, i + 1) + "." + r.slice(i + 1) : r + Array(i - r.length + 2).join("0");
}
var l3 = {
	"%": (e, t) => (e * 100).toFixed(t),
	b: (e) => Math.round(e).toString(2),
	c: (e) => e + "",
	d: 
	// node_modules/d3-format/dist/d3-format.mjs
	function(e) {
		return Math.abs(e = Math.round(e)) >= 1e21 ? e.toLocaleString("en").replace(/,/g, "") : e.toString(10);
	},
	e: (e, t) => e.toExponential(t),
	f: (e, t) => e.toFixed(t),
	g: (e, t) => e.toPrecision(t),
	o: (e) => Math.round(e).toString(8),
	p: (e, t) => c3(e * 100, t),
	r: c3,
	s: function(e, t) {
		var n = e3(e, t);
		if (!n) return s3 = void 0, e.toPrecision(t);
		var r = n[0], i = n[1], a = i - (s3 = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1, o = r.length;
		return a === o ? r : a > o ? r + Array(a - o + 1).join("0") : a > 0 ? r.slice(0, a) + "." + r.slice(a) : "0." + Array(1 - a).join("0") + e3(e, Math.max(0, t + a - 1))[0];
	},
	X: (e) => Math.round(e).toString(16).toUpperCase(),
	x: (e) => Math.round(e).toString(16)
};
function u3(e) {
	return e;
}
var d3 = Array.prototype.map, f3 = [
	"y",
	"z",
	"a",
	"f",
	"p",
	"n",
	"µ",
	"m",
	"",
	"k",
	"M",
	"G",
	"T",
	"P",
	"E",
	"Z",
	"Y"
], p3 = function(e) {
	var t = e.grouping === void 0 || e.thousands === void 0 ? u3 : n3(d3.call(e.grouping, Number), e.thousands + ""), n = e.currency === void 0 ? "" : e.currency[0] + "", r = e.currency === void 0 ? "" : e.currency[1] + "", i = e.decimal === void 0 ? "." : e.decimal + "", a = e.numerals === void 0 ? u3 : function(e) {
		return function(t) {
			return t.replace(/[0-9]/g, function(t) {
				return e[+t];
			});
		};
	}(d3.call(e.numerals, String)), o = e.percent === void 0 ? "%" : e.percent + "", s = e.minus === void 0 ? "−" : e.minus + "", c = e.nan === void 0 ? "NaN" : e.nan + "";
	function l(e, l) {
		e = i3(e);
		var u = e.fill, d = e.align, f = e.sign, p = e.symbol, m = e.zero, h = e.width, g = e.comma, _ = e.precision, v = e.trim, y = e.type;
		y === "n" ? (g = !0, y = "g") : l3[y] || (_ === void 0 && (_ = 12), v = !0, y = "g"), (m || u === "0" && d === "=") && (m = !0, u = "0", d = "=");
		var b = (l && l.prefix !== void 0 ? l.prefix : "") + (p === "$" ? n : p === "#" && /[boxX]/.test(y) ? "0" + y.toLowerCase() : ""), x = (p === "$" ? r : /[%p]/.test(y) ? o : "") + (l && l.suffix !== void 0 ? l.suffix : ""), S = l3[y], C = /[defgprs%]/.test(y);
		_ = _ === void 0 ? 6 : /[gprs]/.test(y) ? Math.max(1, Math.min(21, _)) : Math.max(0, Math.min(20, _));
		function w(e) {
			var n = b, r = x, o, l, p;
			if (y === "c") r = S(e) + r, e = "";
			else {
				e = +e;
				var w = e < 0 || 1 / e < 0;
				if (e = isNaN(e) ? c : S(Math.abs(e), _), v && (e = o3(e)), w && +e == 0 && f !== "+" && (w = !1), n = (w ? f === "(" ? f : s : f === "-" || f === "(" ? "" : f) + n, r = (y === "s" && !isNaN(e) && s3 !== void 0 ? f3[8 + s3 / 3] : "") + r + (w && f === "(" ? ")" : ""), C) {
					for (o = -1, l = e.length; ++o < l;) if (p = e.charCodeAt(o), 48 > p || p > 57) {
						r = (p === 46 ? i + e.slice(o + 1) : e.slice(o)) + r, e = e.slice(0, o);
						break;
					}
				}
			}
			g && !m && (e = t(e, 1e400));
			var T = n.length + e.length + r.length, E = T < h ? Array(h - T + 1).join(u) : "";
			switch (g && m && (e = t(E + e, E.length ? h - r.length : 1e400), E = ""), d) {
				case "<":
					e = n + e + r + E;
					break;
				case "=":
					e = n + E + e + r;
					break;
				case "^":
					e = E.slice(0, T = E.length >> 1) + n + e + r + E.slice(T);
					break;
				default: e = E + n + e + r;
			}
			return a(e);
		}
		return w.toString = function() {
			return e + "";
		}, w;
	}
	return {
		format: l,
		formatPrefix: function(e, t) {
			var n = Math.max(-8, Math.min(8, Math.floor(t3(t) / 3))) * 3, r = 10 ** -n, i = l((e = i3(e), e.type = "f", e), { suffix: f3[8 + n / 3] });
			return function(e) {
				return i(r * e);
			};
		}
	};
}({
	thousands: ",",
	grouping: [3],
	currency: ["$", ""]
}), m3 = p3.format, h3 = p3.formatPrefix;
function g3(e) {
	return Math.max(0, -t3(Math.abs(e)));
}
function _3(e, t) {
	return Math.max(0, Math.max(-8, Math.min(8, Math.floor(t3(t) / 3))) * 3 - t3(Math.abs(e)));
}
function e6(e, t) {
	return e = Math.abs(e), t = Math.abs(t) - e, Math.max(0, t3(t) - t3(e)) + 1;
}
// node_modules/d3-scale/dist/d3-scale.mjs
function t6(e, t) {
	switch (arguments.length) {
		case 0: break;
		case 1:
			this.range(e);
			break;
		default: this.range(t).domain(e);
	}
	return this;
}
function n6(e) {
	return +e;
}
var r6 = [0, 1];
function i6(e) {
	return e;
}
function a6(e, t) {
	return (t -= e = +e) ? function(n) {
		return (n - e) / t;
	} : function(e) {
		return function() {
			return e;
		};
	}(isNaN(t) ? NaN : .5);
}
function o6(e, t, n) {
	var r = e[0], i = e[1], a = t[0], o = t[1];
	return i < r ? (r = a6(i, r), a = n(o, a)) : (r = a6(r, i), a = n(a, o)), function(e) {
		return a(r(e));
	};
}
function s6(e, t, n) {
	var r = Math.min(e.length, t.length) - 1, i = Array(r), a = Array(r), o = -1;
	for (e[r] < e[0] && (e = e.slice().reverse(), t = t.slice().reverse()); ++o < r;) i[o] = a6(e[o], e[o + 1]), a[o] = n(t[o], t[o + 1]);
	return function(t) {
		var n = t0(e, t, 1, r) - 1;
		return a[n](i[n](t));
	};
}
function c6() {
	var e = r6, t = r6, n = p4, r, i, a, o = i6, s, c, l;
	function u() {
		var n = Math.min(e.length, t.length);
		return o !== i6 && (o = function(e, t) {
			var n;
			return e > t && (n = e, e = t, t = n), function(n) {
				return Math.max(e, Math.min(t, n));
			};
		}(e[0], e[n - 1])), s = n > 2 ? s6 : o6, c = l = null, d;
	}
	function d(i) {
		return i == null || isNaN(i = +i) ? a : (c ||= s(e.map(r), t, n))(r(o(i)));
	}
	return d.invert = function(n) {
		return o(i((l ||= s(t, e.map(r), c4))(n)));
	}, d.domain = function(t) {
		return arguments.length ? (e = Array.from(t, n6), u()) : e.slice();
	}, d.range = function(e) {
		return arguments.length ? (t = Array.from(e), u()) : t.slice();
	}, d.rangeRound = function(e) {
		return t = Array.from(e), n = m4, u();
	}, d.clamp = function(e) {
		return arguments.length ? (o = e ? !0 : i6, u()) : o !== i6;
	}, d.interpolate = function(e) {
		return arguments.length ? (n = e, u()) : n;
	}, d.unknown = function(e) {
		return arguments.length ? (a = e, d) : a;
	}, function(e, t) {
		return r = e, i = t, u();
	};
}
function l6(e, t, n, r) {
	var i = function(e, t, n) {
		t = +t, e = +e, n = +n;
		let r = t < e, i = r ? s0(t, e, n) : s0(e, t, n);
		return (r ? -1 : 1) * (i < 0 ? 1 / -i : i);
	}(e, t, n), a;
	switch ((r = i3(r ?? ",f")).type) {
		case "s":
			var o = Math.max(Math.abs(e), Math.abs(t));
			return r.precision == null && !isNaN(a = _3(i, o)) && (r.precision = a), h3(r, o);
		case "":
		case "e":
		case "g":
		case "p":
		case "r":
			r.precision == null && !isNaN(a = e6(i, Math.max(Math.abs(e), Math.abs(t)))) && (r.precision = a - (r.type === "e"));
			break;
		case "f":
		case "%": r.precision == null && !isNaN(a = g3(i)) && (r.precision = a - (r.type === "%") * 2);
	}
	return m3(r);
}
function u6(e) {
	var t = e.domain;
	return e.ticks = function(e) {
		var n = t();
		return o0(n[0], n[n.length - 1], e ?? 10);
	}, e.tickFormat = function(e, n) {
		var r = t();
		return l6(r[0], r[r.length - 1], e ?? 10, n);
	}, e.nice = function(n) {
		n ??= 10;
		var r = t(), i = 0, a = r.length - 1, o = r[i], s = r[a], c, l, u = 10;
		for (s < o && (l = o, o = s, s = l, l = i, i = a, a = l); u-- > 0;) {
			if ((l = s0(o, s, n)) === c) return r[i] = o, r[a] = s, t(r);
			if (l > 0) o = Math.floor(o / l) * l, s = Math.ceil(s / l) * l;
			else if (l < 0) o = Math.ceil(o * l) / l, s = Math.floor(s * l) / l;
			else break;
			c = l;
		}
		return e;
	}, e;
}
function d6() {
	var e = c6()(i6, i6);
	return e.copy = function() {
		return function(e, t) {
			return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown());
		}(e, d6());
	}, t6.apply(e, arguments), u6(e);
}
// src/core/colors.ts
var f6 = "#27ae60", p6 = "#95a5a6", m6 = "#d5dbdb", h6 = {
	query: { label: "Query genes" },
	sequence_length: {
		label: "Protein length",
		field: "sequence_length"
	},
	gc_content: {
		label: "GC content",
		field: "gc_content"
	},
	nr_exons: {
		label: "Number of exons",
		field: "nr_exons"
	},
	similarity: {
		label: "Gene function similarity",
		field: "similarity"
	}
}, g6 = ["red", "blue"], _6 = (e) => !!(e.value || e.field);
function eb(e) {
	return (t) => {
		if (!t) return;
		let n;
		try {
			n = e.value ? e.value(t) : t[e.field];
		} catch {
			return;
		}
		return typeof n == "number" && Number.isFinite(n) ? n : void 0;
	};
}
function tb(e, t) {
	let n = [...t];
	return Object.entries(e).filter(([, e]) => {
		if (!_6(e)) return !0;
		let t = eb(e);
		return n.some((e) => t(e) !== void 0);
	}).map(([e]) => e);
}
function nb(e, t, n) {
	if (!e || !_6(e)) return { color: (e, t) => n(t) ? f6 : p6 };
	let r = eb(e), i = e.domain;
	if (!i) {
		let e = [...t].map(r).filter((e) => e !== void 0), n = Math.min(...e), a = Math.max(...e);
		i = e.length ? [n, a] : [0, 1];
	}
	i[1] === i[0] && (i = [i[0], i[0] + 1]);
	let a = e.colors ?? g6, o = d6().domain(i).range(a).clamp(!0);
	return {
		color: (e) => {
			let t = r(e);
			return t === void 0 ? m6 : o(t);
		},
		legend: {
			label: e.label,
			domain: i,
			colors: a
		}
	};
}
function rb(e, t = 6) {
	return d6().domain(e).ticks(t);
}
// src/core/levels.ts
var ib = /* @__PURE__ */ new WeakMap();
function ab(e) {
	let t = ib.get(e);
	if (t) return t;
	let n = {};
	for (let t of Object.keys(e)) {
		let r = e[t];
		for (let e of Object.keys(r)) {
			let t = n[e] ??= [];
			r[e].forEach((e, n) => {
				(t[n] === void 0 || t[n] < e.length) && (t[n] = e.length);
			});
		}
	}
	return ib.set(e, n), n;
}
function ob(e) {
	let { perSpecies: t, level: n, geneData: r, hogMetadata: i } = e, a = e.maxima ?? ab(t), o = e.species ?? Object.keys(t), s = Number(e.coverageThreshold ?? 0), c, l = 0;
	for (let e of o) {
		let r = t[e]?.[n];
		r && r.length !== 0 && (l += 1, c ??= r.map((e, t) => ({
			index: t,
			name: `hog_${t}`,
			genes: [],
			numberSpecies: 0,
			maxInHog: 0
		})), r.forEach((e, t) => {
			if (e.length > 0) {
				let n = c[t];
				n.genes = n.genes.concat(e), n.numberSpecies += 1, n.maxInHog = Math.max(n.maxInHog, e.length);
			}
		}));
	}
	let u = [], d = [], f = [], p = 0;
	for (let e of c ?? []) {
		let t = e.numberSpecies * 100 / l, a = i?.[e.genes[0]]?.[n]?.split("_")[0];
		if (!(t >= s)) {
			d.push(e.index), f.push(a ? {
				index: e.index,
				hogId: a
			} : { index: e.index });
			continue;
		}
		let o = {
			...e,
			coverage: t,
			start: p
		}, c = e.genes.map((e) => r?.get(e)?.protid).find((e) => e);
		c && (o.protId = c), a && (o.hogId = a, o.name = a), u.push(o), p += e.maxInHog;
	}
	let m = new Set(d), h = a[n] ?? [], g = /* @__PURE__ */ new Map();
	return {
		level: n,
		columns: u,
		removed: d,
		hidden: f,
		numberSpecies: l,
		totalSlots: p,
		row: (e) => {
			let r = g.get(e);
			if (r) return r;
			r = [];
			let i = 0;
			return (t[e]?.[n] ?? []).forEach((e, t) => {
				m.has(t) || ([...e].sort().forEach((e, n) => {
					r.push({
						id: e,
						hog: t,
						slot: i + n,
						posInHog: n
					});
				}), i += h[t]);
			}), g.set(e, r), r;
		}
	};
}
// src/core/links.ts
function sb(e = "") {
	let t = e.replace(/\/$/, "");
	return {
		links: {
			gene: `${t}/oma/vps/{xref}/`,
			hogFasta: `${t}/oma/hog/{hogId}/{level}/fasta`,
			hogMembers: `${t}/oma/hog/{hogId}/{level}/table/`,
			hogViewer: `${t}/oma/hog/{hogId}/{level}/iham/`,
			hogChromosome: `${t}/oma/ancestralgenome/{level}/chromosome/?query={hogId}`
		},
		api: {
			goAnnotations: `${t}/api/protein/{protId}/gene_ontology/?format=json`,
			hogLookup: `${t}/api/hog/{protId}/members/?level={level}`
		}
	};
}
var cb = {
	links: {},
	api: {}
};
function lb(e, t) {
	if (!e) return;
	let n = !1, r = e.replace(/\{(\w+)\}/g, (e, r) => {
		let i = t[r];
		return i === void 0 || i === "" ? (n = !0, "") : encodeURIComponent(String(i));
	});
	return n || !function(e) {
		let t = /^([a-z][a-z0-9+.-]*):/i.exec(e);
		return !t || /^https?$/i.test(t[1]);
	}(r) ? void 0 : r;
}
// src/core/tree.ts
function ub(e) {
	let t = {}, n = (e) => {
		if (e?.children) {
			for (let n of e.children) t[n.name] = e.name;
			e.children.forEach(n);
		}
	};
	return n(e), t;
}
function db(e) {
	let t = (e) => {
		if (!e.children) return {
			cnts: 1,
			data: e
		};
		let n = e.children.map(t);
		return n.sort((e, t) => e.cnts === t.cnts ? e.data.name.localeCompare(t.data.name) : e.cnts - t.cnts), e.children = n.map((e) => e.data), {
			cnts: n.reduce((e, t) => e + t.cnts, 0),
			data: e
		};
	};
	return t(e).data;
}
function fb(e) {
	let t = [], n = (e, r, i) => {
		let a = {
			id: t.length,
			name: e.name ?? "",
			parent: r,
			children: [],
			depth: i,
			leafNames: []
		};
		return t.push(a), a.children = (e.children ?? []).map((e) => n(e, a, i + 1)), a.leafNames = a.children.length ? a.children.flatMap((e) => e.leafNames) : [a.name], a;
	};
	return {
		root: n(e, void 0, 0),
		nodes: t
	};
}
function pb(e, t) {
	let n = [], r = [], i = [], a = /* @__PURE__ */ new Map(), o = (e) => {
		let n = !e.children.length || t.has(e.id) ? 0 : 1 + Math.max(...e.children.map(o));
		return a.set(e.id, n), n;
	}, s = o(e) || 1, c = (e) => {
		let o = t.has(e.id) && e.children.length > 0, l = !e.children.length || o, u = {
			node: e,
			x: 1 - a.get(e.id) / s,
			y: 0,
			isRow: l,
			collapsed: o
		};
		if (n.push(u), l) u.y = r.length, r.push(u);
		else {
			let t = e.children.map(c);
			u.y = (t[0].y + t[t.length - 1].y) / 2;
			for (let e of t) i.push({
				from: u,
				to: e
			});
		}
		return u;
	};
	return c(e), {
		nodes: n,
		rows: r,
		links: i
	};
}
// src/core/newick.ts
function mb(e) {
	let t = [], n = {}, r = e.split(/(\s*;|\(|\)|,|:|"\s*)/), i = !1;
	for (let e = 0; e < r.length; e++) {
		let a = r[e];
		if (i && a !== "\"") n.name = (n.name ?? "") + a;
		else switch (a = a.trim()) {
			case "\"":
				i = !i;
				break;
			case "(": {
				let e = {};
				n.children = [e], t.push(n), n = e;
				break;
			}
			case ",": {
				let e = {};
				t[t.length - 1].children.push(e), n = e;
				break;
			}
			case ")":
				n = t.pop();
				break;
			case ":": break;
			default: {
				let t = r[e - 1];
				t === ")" || t === "(" || t === "," ? n.name = a : t === ":" && (n.branch_length = parseFloat(a));
			}
		}
	}
	return n;
}
// src/core/phyloxml.ts
function hb(e) {
	let t = new DOMParser().parseFromString(e, "application/xml"), n = t.getElementsByTagName("parsererror")[0];
	if (n) throw Error(`Invalid phyloXML: ${n.textContent?.trim()}`);
	let r = e8(e8(t.documentElement, "phylogeny") ?? t.documentElement, "clade");
	if (!r) throw Error("phyloXML contains no clade");
	return gb(r);
}
function gb(e) {
	let t = {}, n = e8(e, "name")?.textContent?.trim();
	if (n) t.name = n;
	else {
		let n = e8(e, "taxonomy"), r = n && e8(n, "scientific_name")?.textContent?.trim();
		r && (t.name = r);
	}
	let r = e8(e, "branch_length")?.textContent ?? e.getAttribute("branch_length");
	r && (t.branch_length = parseFloat(r));
	let i = _b(e, "clade").map(gb);
	return i.length && (t.children = i), t;
}
function _b(e, t) {
	return Array.from(e.children).filter((e) => e.localName === t);
}
function e8(e, t) {
	return _b(e, t)[0];
}
// src/core/orthoxml.ts
function t8(e) {
	if (typeof e != "string") return e;
	let t = e.trimStart();
	return t.startsWith("<?xml") || t.startsWith("<phyloxml") ? hb(t) : mb(t);
}
function n8(e, t, n = {}) {
	let r = new DOMParser().parseFromString(t, "application/xml"), i = r.getElementsByTagName("parsererror")[0];
	if (i) throw Error(`Invalid OrthoXML: ${i.textContent?.trim()}`);
	let a = n.augmented ?? function(e) {
		let t = Array.from(e.getElementsByTagNameNS("*", "orthologGroup"));
		return t.length > 0 && t.every((e) => e.hasAttribute("taxonId") || /^HOG:.+_\d+$/.test(e.getAttribute("id") ?? ""));
	}(r), o = n.queryHog ?? null, s = {}, c = {}, l = [], u = {}, d = {}, f = [], p, m = {}, h = 0, g = "", _ = [], v = /* @__PURE__ */ new Set(), y = {}, b = (e) => (y[e] = y[e] === void 0 ? 0 : y[e] + 1, y[e]), x = t8(e), S = () => {
		let e = (t) => {
			if (t !== void 0 && t.children !== void 0) {
				let n = t.children.map(e).filter((e) => e !== void 0);
				if (f.indexOf(t.name) >= 0) {
					for (let e in u) u[e] === t.name && (u[e] += " (species)");
					f[f.indexOf(t.name)] += " (species)", n.push({ name: `${t.name} (species)` });
				}
				return n.length === 0 ? void 0 : n.length === 1 ? (v.add(t.name), n[0]) : {
					name: t.name,
					children: n
				};
			}
			if (t && f.indexOf(t.name) >= 0) return { name: t.name };
		};
		return e(x);
	}, C = (e, t, n) => {
		for (let r of e) {
			let e = u[r], i = s[e] ??= {}, a = i[t] ??= [];
			for (; a.length <= n;) a.push([]);
			a[n].push(r);
		}
	}, w = (e) => {
		let t = u[e], n = [t], r = m[t];
		for (; r !== void 0;) n.push(r), r = m[r];
		return n;
	}, T = (e) => {
		let t = w(e[0]), n = t.map(() => 0);
		for (let r of e) {
			let e = w(r).findIndex((e) => t.indexOf(e) >= 0);
			for (let r = e; r < t.length; r++) n[r]++;
		}
		return t[n.indexOf(e.length)];
	}, E = (e) => {
		for (let t of Object.keys(e.speciesSublevels)) {
			if (t === e.lev) continue;
			let n = e.speciesSublevels[t], r = m[t];
			for (; r !== void 0 && r !== e.lev;) C(n, r, b(r)), r = m[r];
		}
	}, ee = (e) => {
		let t = _[_.length - 1];
		switch (e.localName) {
			case "species":
				g = e.getAttribute("name") ?? "", f.push(g);
				break;
			case "gene": {
				let t = parseInt(e.getAttribute("id") ?? "", 10);
				u[t] = g, d[t] = e.getAttribute("protId") ?? "";
				break;
			}
			case "geneRef": {
				let n = parseInt(e.getAttribute("id") ?? "", 10);
				if (t.memb.push(n), a) {
					let e = {};
					for (let t of _) e[String(t.lev)] = t.hogId;
					c[n] = e;
				} else {
					let e = u[n];
					C([n], e, b(e)), (t.speciesSublevels[e] ??= []).push(n);
				}
				break;
			}
			case "orthologGroup": {
				let t = {
					memb: [],
					speciesSublevels: {}
				};
				a && (t.hogId = e.getAttribute("id") ?? void 0), h += 1, _.push(t);
				break;
			}
			case "property":
				e.getAttribute("name") === "TaxRange" && t && (t.lev = e.getAttribute("value") ?? void 0);
				break;
			case "groups": p = S(), m = ub(p);
		}
	}, D = (e) => {
		if (e.localName !== "orthologGroup") return;
		let t = _.pop();
		if (t.hogId && o === t.hogId && (l = t.memb.slice()), t.lev === void 0 && (t.lev = T(t.memb)), v.has(t.lev) || (C(t.memb, t.lev, b(t.lev)), E(t)), --h > 0) {
			let e = _[_.length - 1];
			if (e.memb.push(...t.memb), !a) {
				let n = m[t.lev];
				for (; n !== void 0 && n !== e.lev;) C(t.memb, n, b(n)), n = m[n];
			}
		}
	}, O = (e) => {
		ee(e);
		for (let t of Array.from(e.children)) O(t);
		D(e);
	};
	O(r.documentElement);
	for (let e of Object.keys(s)) {
		let t = s[e];
		for (let e of Object.keys(t)) {
			for (let n of t[e]) n.sort();
			for (; y[e] >= t[e].length;) t[e].push([]);
		}
	}
	if (!p) throw Error("OrthoXML contains no <groups> element");
	return {
		perSpecies: s,
		hogMetadata: c,
		queryMembers: l,
		tree: db(p),
		xrefs: d,
		augmented: a
	};
}
// src/composables/useHogData.ts
async function r8(e) {
	let t = await fetch(e);
	if (!t.ok) throw Error(`${t.status} ${t.statusText} while loading ${e}`);
	return t.text();
}
function i8() {
	return new Promise((e) => {
		let t = setTimeout(e, 100);
		typeof requestAnimationFrame == "function" && requestAnimationFrame(() => requestAnimationFrame(() => {
			clearTimeout(t), e();
		}));
	});
}
function a8(e) {
	let t = /* @__PURE__ */ ma(null), n = /* @__PURE__ */ ma([]), r = /* @__PURE__ */ ma("idle"), i = Q(() => r.value !== "idle"), a = /* @__PURE__ */ ma(null), o = /* @__PURE__ */ ma(null), s = 0;
	return H(e, async (e) => {
		let i = e.orthoxml || e.orthoxmlUrl, c = e.speciesTree || e.speciesTreeUrl;
		if (!i || !c) {
			t.value = null;
			return;
		}
		let l = ++s;
		r.value = "loading", a.value = null, o.value = null;
		let u = null, d = e.geneData ? Promise.resolve(e.geneData) : e.geneDataUrl ? r8(e.geneDataUrl).then((e) => JSON.parse(e)).catch((e) => (u = e instanceof Error ? e : Error(String(e)), [])) : Promise.resolve([]);
		try {
			let [i, a, c] = await Promise.all([
				e.orthoxml ?? r8(e.orthoxmlUrl),
				e.speciesTree ?? r8(e.speciesTreeUrl),
				d
			]);
			if (l !== s || (r.value = "processing", await i8(), l !== s)) return;
			let f = n8(a, i, {
				augmented: e.augmented,
				queryHog: e.queryHog
			});
			n.value = Array.isArray(c) ? c : [], o.value = u, t.value = f;
		} catch (e) {
			l === s && (a.value = e instanceof Error ? e : Error(String(e)), t.value = null);
		} finally {
			l === s && (r.value = "idle");
		}
	}, {
		immediate: !0,
		deep: !0
	}), {
		parsed: t,
		geneData: n,
		geneMap: Q(() => new Map(n.value.map((e) => [Number(e.id), e]))),
		loading: i,
		phase: r,
		error: a,
		geneDataError: o
	};
}
var o8 = /* @__PURE__ */ new Map();
function s8(e) {
	let t = o8.get(e);
	return t || ((t = fetch(e).then((e) => {
		if (!e.ok) throw Error(`${e.status} ${e.statusText}`);
		return e.json();
	})).catch(() => o8.delete(e)), o8.set(e, t)), t;
}
// src/components/GeneInfo.vue?vue&type=script&setup=true&lang.ts
var c8 = ["href"], l8 = { key: 1 }, u8 = {
	key: 0,
	class: "iham-muted"
}, d8 = {
	key: 1,
	class: "iham-muted"
}, f8 = {
	key: 2,
	class: "iham-muted"
}, p8 = { key: 3 }, m8 = { class: "iham-muted" }, h8 = /* @__PURE__ */ _c({
	__name: "GeneInfo",
	props: {
		geneId: { type: Number },
		gene: { type: Object },
		xref: { type: String },
		endpoints: { type: Object }
	},
	setup(e) {
		let t = e, n = Q(() => t.gene?.xrefid ?? t.xref), r = Q(() => lb(t.endpoints.links.gene, {
			xref: n.value,
			protId: t.gene?.protid,
			geneId: t.geneId
		})), i = Q(() => lb(t.endpoints.api.goAnnotations, { protId: t.gene?.protid })), a = /* @__PURE__ */ z(null), o = /* @__PURE__ */ z("idle");
		H(i, async (e) => {
			if (a.value = null, !e) o.value = "idle";
			else {
				o.value = "loading";
				try {
					let t = await s8(e);
					if (e !== i.value) return;
					let n = /* @__PURE__ */ new Set();
					a.value = t.filter((e) => !n.has(e.GO_term) && n.add(e.GO_term)).map((e) => ({
						id: e.GO_term,
						name: e.name
					})), o.value = "done";
				} catch {
					e === i.value && (o.value = "error");
				}
			}
		}, { immediate: !0 });
		let s = Q(() => {
			let e = t.gene;
			return e ? [
				["Protein length", e.sequence_length],
				["GC content", typeof e.gc_content == "number" ? e.gc_content.toFixed(3) : void 0],
				["Exons", e.nr_exons]
			].filter(([, e]) => e != null) : [];
		});
		return (e, t) => (K(), q("dl", null, [
			n.value ? (K(), q(G, { key: 0 }, [t[0] ||= J("dt", null, "Cross reference", -1), J("dd", null, [r.value ? (K(), q("a", {
				key: 0,
				href: r.value,
				target: "_blank",
				rel: "noopener"
			}, M(n.value), 9, c8)) : (K(), q("span", l8, M(n.value), 1))])], 64)) : X("", !0),
			(K(!0), q(G, null, ou(s.value, ([e, t]) => (K(), q(G, { key: e }, [J("dt", null, M(e), 1), J("dd", null, M(t), 1)], 64))), 128)),
			o.value === "idle" ? X("", !0) : (K(), q(G, { key: 1 }, [t[1] ||= J("dt", null, "GO annotations", -1), o.value === "loading" ? (K(), q("dd", u8, "loading…")) : o.value === "error" ? (K(), q("dd", d8, "could not be loaded")) : a.value?.length ? (K(), q("dd", p8, [J("ul", null, [(K(!0), q(G, null, ou(a.value, (e) => (K(), q("li", { key: e.id }, [J("span", m8, M(e.id), 1), hm(" " + M(e.name), 1)]))), 128))])])) : (K(), q("dd", f8, "none"))], 64))
		]));
	}
}), g8 = ["width", "height"], _8 = [
	"aria-label",
	"transform",
	"onClick",
	"onKeydown"
], ex = /*@__PURE__*/ _c({
	__name: "HogHeader",
	props: {
		columns: { type: Array },
		cellWidth: { type: Number },
		height: { type: Number },
		width: { type: Number },
		activeIndex: { type: [Number, null] }
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = t;
		return (t, r) => (K(), q("svg", {
			class: "iham-header",
			width: e.width,
			height: e.height,
			role: "list",
			"aria-label": "HOG columns"
		}, [(K(!0), q(G, null, ou(e.columns, (t) => (K(), q("g", {
			key: t.index,
			class: he(["iham-header-col", { "is-active": t.index === e.activeIndex }]),
			role: "listitem",
			tabindex: "0",
			"aria-label": `${t.name}: ${t.genes.length} genes, ${t.coverage.toFixed(0)}% of species`,
			transform: `translate(${(t.start + t.maxInHog / 2) * e.cellWidth},${e.height / 2})`,
			onClick: (e) => n("select", t, e),
			onKeydown: s1((e) => n("select", t, e), ["enter"])
		}, [
			J("title", null, M(t.name), 1),
			r[0] ||= J("circle", { r: "7" }, null, -1),
			r[1] ||= J("text", { dy: "0.35em" }, "?", -1)
		], 42, _8))), 128))], 8, g8));
	}
}), tx = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, nx = /*#__PURE__*/ tx(ex, [["styles", [".iham-header{display:block}.iham-header-col{cursor:pointer}.iham-header-col circle{fill:var(--iham-bg,#fff);stroke:var(--iham-muted,#7f8c8d)}.iham-header-col text{fill:var(--iham-muted,#7f8c8d);text-anchor:middle;-webkit-user-select:none;user-select:none;font-size:9px}.iham-header-col:hover circle,.iham-header-col.is-active circle,.iham-header-col:focus-visible circle{stroke:var(--iham-accent,#2c3e50);stroke-width:2px}.iham-header-col:focus{outline:none}"]]]), rx = {
	key: 0,
	class: "iham-muted"
}, ix = ["href"], ax = /* @__PURE__ */ _c({
	__name: "HogInfo",
	props: {
		column: { type: Object },
		level: { type: String },
		endpoints: { type: Object }
	},
	emits: ["resolved"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ z(null), a = /* @__PURE__ */ z("idle");
		H(() => [n.column, n.level], async ([e, t]) => {
			i.value = e.hogId ? {
				hogId: e.hogId,
				level: t
			} : null, a.value = "idle";
			let o = !e.hogId && lb(n.endpoints.api.hogLookup, {
				protId: e.protId,
				level: t
			});
			if (o) {
				a.value = "loading";
				try {
					let t = await s8(o);
					if (e !== n.column) return;
					i.value = {
						hogId: t.hog_id,
						level: t.level
					}, a.value = "idle", r("resolved", t.hog_id);
				} catch {
					e === n.column && (a.value = "error");
				}
			}
		}, { immediate: !0 });
		let o = Q(() => {
			let e = i.value;
			if (!e) return [];
			let t = {
				hogId: e.hogId,
				level: e.level
			}, r = n.endpoints.links;
			return [
				{
					label: "Sequences (FASTA)",
					href: lb(r.hogFasta, t)
				},
				{
					label: `Show ${e.hogId} members`,
					href: lb(r.hogMembers, t)
				},
				{
					label: `Set focal to ${e.hogId}`,
					href: lb(r.hogViewer, t)
				},
				{
					label: "Locate in chromosome viewer",
					href: lb(r.hogChromosome, t)
				}
			].filter((e) => !!e.href);
		});
		return (t, n) => (K(), q("ul", null, [
			J("li", null, M(e.column.genes.length) + " " + M(e.column.genes.length === 1 ? "gene" : "genes"), 1),
			J("li", null, M(e.column.coverage.toFixed(2)) + "% species represented", 1),
			a.value === "loading" ? (K(), q("li", rx, "resolving HOG…")) : X("", !0),
			(K(!0), q(G, null, ou(o.value, (e) => (K(), q("li", { key: e.label }, [J("a", {
				href: e.href,
				target: "_blank",
				rel: "noopener"
			}, M(e.label), 9, ix)]))), 128))
		]));
	}
}), ox = ["aria-label"], sx = /*#__PURE__*/ tx(/* @__PURE__ */ _c({
	__name: "HogMatrix",
	props: {
		view: { type: Object },
		rows: { type: Array },
		geneMap: { type: Map },
		color: { type: Function },
		cellWidth: { type: Number },
		rowHeight: { type: Number },
		viewport: { type: Object },
		cladeRows: { type: Object }
	},
	emits: ["geneHover", "geneClick"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = /* @__PURE__ */ z(null), o = /* @__PURE__ */ z(null), s = Q(() => Math.max(r.view.totalSlots * r.cellWidth, 1)), c = Q(() => r.rows.length * r.rowHeight), l = Q(() => {
			let e = Math.max(0, Math.min(r.viewport.width, s.value)), t = Math.max(0, Math.min(r.viewport.height, c.value));
			return {
				x: Math.max(0, Math.min(r.viewport.x, s.value - e)),
				y: Math.max(0, Math.min(r.viewport.y, c.value - t)),
				w: e,
				h: t
			};
		});
		function u(e) {
			return e.collapsed ? [] : r.view.row(e.node.name);
		}
		function d(e, t) {
			let n = 0, r = e.length;
			for (; n < r;) {
				let i = n + r >> 1;
				e[i].slot < t ? n = i + 1 : r = i;
			}
			return n;
		}
		let f = 0;
		function p() {
			f ||= requestAnimationFrame(() => {
				f = 0, m();
			});
		}
		function m() {
			let e = a.value, t = e?.getContext("2d");
			if (!e || !t) return;
			let { x: n, y: i, w: s, h: c } = l.value, f = window.devicePixelRatio || 1, p = Math.round(s * f), m = Math.round(c * f);
			(e.width !== p || e.height !== m) && (e.width = p, e.height = m), t.setTransform(f, 0, 0, f, 0, 0), t.clearRect(0, 0, s, c), t.translate(-n, -i);
			let h = r.cellWidth, g = r.rowHeight, _ = Math.floor((g - g * .8) / 2), v = Math.max(0, Math.floor(i / g)), y = Math.min(r.rows.length - 1, Math.ceil((i + c) / g)), b = Math.floor(n / h), x = Math.ceil((n + s) / h);
			for (let e = v; e <= y; e++) {
				let n = u(r.rows[e]);
				for (let i = d(n, b); i < n.length && n[i].slot <= x; i++) {
					let a = n[i];
					t.fillStyle = r.color(r.geneMap.get(a.id), a.id), t.fillRect(a.slot * h + _, e * g + _, h - 2 * _, g - 2 * _);
				}
			}
			let S = Math.max(i, r.cladeRows.start * g), C = Math.min(i + c, r.cladeRows.end * g);
			t.strokeStyle = getComputedStyle(e).getPropertyValue("--iham-separator").trim() || "#000", t.lineWidth = 2, t.beginPath();
			let w = r.view.columns;
			for (let e = 0; e < w.length - 1; e++) {
				let r = (w[e].start + w[e].maxInHog) * h;
				C > S && r >= n - 2 && r <= n + s + 2 && (t.moveTo(r, S), t.lineTo(r, C));
			}
			t.stroke();
			let T = o.value;
			T && (t.strokeStyle = "#000", t.lineWidth = 1.5, t.strokeRect(T.cell.slot * h + _ - 1, T.row * g + _ - 1, h - 2 * _ + 2, g - 2 * _ + 2));
		}
		function h(e) {
			let t = a.value.getBoundingClientRect(), n = e.clientX - t.left + l.value.x, i = e.clientY - t.top + l.value.y, o = Math.floor(i / r.rowHeight), s = r.rows[o];
			if (!s) return null;
			let c = Math.floor(n / r.cellWidth), f = u(s), p = f[d(f, c)];
			return p && p.slot === c ? {
				cell: p,
				row: o
			} : null;
		}
		function g(e) {
			let t = h(e);
			t?.cell !== o.value?.cell && (o.value = t, p()), i("geneHover", t?.cell ?? null, e);
		}
		function _(e) {
			o.value && (o.value = null, p()), i("geneHover", null, e);
		}
		function v(e) {
			let t = h(e);
			t && i("geneClick", t.cell, e);
		}
		return H(() => [
			r.view,
			r.rows,
			r.color,
			r.geneMap,
			l.value,
			r.cladeRows
		], p), ml(m), t({ redraw: p }), (t, n) => (K(), q("div", {
			class: "iham-matrix",
			style: ue({
				width: `${s.value}px`,
				height: `${c.value}px`
			})
		}, [J("canvas", {
			ref_key: "canvas",
			ref: a,
			class: he(["iham-matrix-canvas", { "is-pointer": o.value }]),
			style: ue({
				width: `${l.value.w}px`,
				height: `${l.value.h}px`,
				transform: `translate(${l.value.x}px, ${l.value.y}px)`
			}),
			role: "img",
			"aria-label": `Gene matrix: ${e.view.columns.length} HOGs at ${e.view.level}`,
			onMousemove: g,
			onMouseleave: _,
			onClick: v
		}, null, 46, ox)], 4));
	}
}), [["styles", [".iham-matrix{position:relative}.iham-matrix-canvas{display:block;position:absolute;top:0;left:0}.iham-matrix-canvas.is-pointer{cursor:pointer}"]]]), cx = ["aria-label"], lx = { class: "iham-popover-title" }, ux = { class: "iham-popover-body" }, dx = /*#__PURE__*/ tx(/* @__PURE__ */ _c({
	__name: "IHamPopover",
	props: {
		x: { type: Number },
		y: { type: Number },
		title: { type: String },
		passive: { type: Boolean },
		containerWidth: { type: Number }
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ z(null), a = /* @__PURE__ */ z(n.x);
		function o() {
			let e = i.value?.offsetWidth ?? 0;
			a.value = n.x + 12 + e > n.containerWidth ? Math.max(0, n.x - e - 12) : n.x + 12;
		}
		H(() => [n.x, n.y], () => os(o)), ml(() => {
			o(), n.passive || i.value?.focus();
		});
		function s(e) {
			e.key === "Escape" && r("close");
		}
		return ml(() => window.addEventListener("keydown", s)), _l(() => window.removeEventListener("keydown", s)), (t, n) => (K(), q("div", {
			ref_key: "el",
			ref: i,
			class: he(["iham-popover", { "is-passive": e.passive }]),
			style: ue({
				left: `${a.value}px`,
				top: `${e.y + 8}px`
			}),
			role: "dialog",
			"aria-label": e.title,
			tabindex: "-1"
		}, [J("div", lx, [J("span", null, M(e.title), 1), e.passive ? X("", !0) : (K(), q("button", {
			key: 0,
			type: "button",
			class: "iham-popover-close",
			"aria-label": "Close",
			onClick: n[0] ||= (e) => r("close")
		}, "×"))]), J("div", ux, [su(t.$slots, "default")])], 14, cx));
	}
}), [["styles", [".iham-popover{z-index:20;background:var(--iham-bg,#fff);min-width:160px;max-width:320px;color:var(--iham-fg,#222);border:1px solid var(--iham-border,#ddd);border-radius:4px;font-size:12px;position:absolute;box-shadow:0 4px 14px #0000002e}.iham-popover:focus{outline:none}.iham-popover.is-passive{pointer-events:none}.iham-popover-title{background:var(--iham-popover-title-bg,#2c3e50);color:var(--iham-popover-title-fg,#fff);word-break:break-all;border-radius:3px 3px 0 0;justify-content:space-between;align-items:center;gap:8px;padding:6px 8px;font-weight:600;display:flex}.iham-popover-close{color:inherit;cursor:pointer;background:0 0;border:none;padding:0 2px;font-size:16px;line-height:1}.iham-popover-body{max-height:260px;padding:6px 8px;overflow:auto}.iham-popover-body ul{margin:0;padding:0;list-style:none}.iham-popover-body li{padding:2px 0}.iham-popover-body a{color:var(--iham-link,#2a6ebb)}.iham-popover-body button.iham-link-button{color:var(--iham-link,#2a6ebb);cursor:pointer;font:inherit;text-align:left;background:0 0;border:none;padding:2px 0}.iham-popover-body button.iham-link-button:hover{text-decoration:underline}.iham-popover-body dt{margin-top:4px;font-weight:600}.iham-popover-body dd{margin:0}.iham-muted{color:var(--iham-muted,#7f8c8d)}"]]]), fx = ["aria-label"], px = { class: "iham-legend-label" }, mx = ["width"], hx = ["stop-color"], gx = ["stop-color"], _x = ["fill"], e5 = ["transform"], t5 = { y: "14" }, n5 = 200, r5 = /*#__PURE__*/ tx(/* @__PURE__ */ _c({
	__name: "ColorLegend",
	props: {
		label: { type: String },
		domain: { type: Array },
		colors: { type: Array }
	},
	setup(e) {
		let t = e, n = `iham-legend-${function() {
			let e = oh();
			return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
		}()}`, r = Q(() => rb(t.domain, 5).map((e) => ({
			value: e,
			x: (e - t.domain[0]) / (t.domain[1] - t.domain[0]) * n5
		}))), i = (e) => Math.abs(e) < 1 && e !== 0 ? e.toFixed(2) : String(Math.round(e * 100) / 100);
		return (t, a) => (K(), q("div", {
			class: "iham-legend",
			role: "img",
			"aria-label": `${e.label} from ${i(e.domain[0])} to ${i(e.domain[1])}`
		}, [J("span", px, M(e.label), 1), (K(), q("svg", {
			width: 220,
			height: "30"
		}, [
			J("defs", null, [J("linearGradient", { id: n }, [J("stop", {
				offset: "0",
				"stop-color": e.colors[0]
			}, null, 8, hx), J("stop", {
				offset: "1",
				"stop-color": e.colors[1]
			}, null, 8, gx)])]),
			J("rect", {
				x: "10",
				y: "2",
				width: n5,
				height: "10",
				fill: `url(#${n})`
			}, null, 8, _x),
			(K(!0), q(G, null, ou(r.value, (e) => (K(), q("g", {
				key: e.value,
				transform: `translate(${10 + e.x},12)`
			}, [a[0] ||= J("line", { y2: "4" }, null, -1), J("text", t5, M(i(e.value)), 1)], 8, e5))), 128))
		], 8, mx))], 8, fx));
	}
}), [["styles", [".iham-legend{align-items:center;gap:8px;display:inline-flex}.iham-legend svg line{stroke:currentColor}.iham-legend svg text{fill:currentColor;text-anchor:middle;font-size:10px}"]]]), i5 = { class: "iham-toolbar" }, a5 = { class: "iham-toolbar-row" }, o5 = { class: "iham-toolbar-level" }, s5 = {
	key: 0,
	class: "iham-badge"
}, c5 = {
	key: 0,
	class: "iham-notice",
	role: "status"
}, l5 = ["aria-expanded"], u5 = { "aria-hidden": "true" }, d5 = {
	key: 0,
	class: "iham-toolbar-row iham-toolbar-settings"
}, f5 = { key: 0 }, p5 = ["value"], m5 = ["value"], h5 = ["value"], g5 = ["value"], _5 = {
	key: 1,
	class: "iham-notice",
	role: "status"
}, e7 = /*#__PURE__*/ tx(/* @__PURE__ */ _c({
	__name: "IHamToolbar",
	props: {
		level: { type: String },
		collapsible: { type: Boolean },
		frozen: { type: Boolean },
		schemes: { type: Array },
		colorScheme: { type: null },
		legend: { type: Object },
		tooltipTrigger: { type: String },
		coverageThreshold: { type: Number },
		removedCount: { type: Number }
	},
	emits: [
		"update:colorScheme",
		"update:tooltipTrigger",
		"update:coverageThreshold",
		"unfreeze"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ z(!n.collapsible);
		function a(e) {
			let t = Number(e.target.value);
			r("update:coverageThreshold", Number.isFinite(t) ? Math.min(100, Math.max(0, t)) : 0);
		}
		return (t, n) => (K(), q("div", i5, [J("div", a5, [
			J("div", o5, [
				n[7] ||= hm(" Level: ", -1),
				J("strong", null, M(e.level), 1),
				e.frozen ? (K(), q("span", s5, [n[6] ||= hm(" frozen ", -1), J("button", {
					type: "button",
					class: "iham-badge-button",
					onClick: n[0] ||= (e) => r("unfreeze")
				}, "unfreeze")])) : X("", !0)
			]),
			i.value ? X("", !0) : (K(), q(G, { key: 0 }, [e.removedCount > 0 ? (K(), q("span", c5, [hm(M(e.removedCount) + " " + M(e.removedCount === 1 ? "HOG" : "HOGs") + " hidden ", 1), J("button", {
				type: "button",
				class: "iham-badge-button",
				onClick: n[1] ||= (e) => r("update:coverageThreshold", 0)
			}, "show all")])) : X("", !0), e.legend ? (K(), lm(r5, ge(th({ key: 1 }, e.legend)), null, 16)) : X("", !0)], 64)),
			e.collapsible ? (K(), q("button", {
				key: 1,
				type: "button",
				class: "iham-settings-toggle",
				"aria-expanded": i.value,
				onClick: n[2] ||= (e) => i.value = !i.value
			}, [n[8] ||= hm(" Settings ", -1), J("span", u5, M(i.value ? "▴" : "▾"), 1)], 8, l5)) : X("", !0)
		]), i.value ? (K(), q("div", d5, [
			e.colorScheme === null ? X("", !0) : (K(), q("label", f5, [n[9] ||= hm(" Colour ", -1), J("select", {
				value: e.colorScheme,
				onChange: n[3] ||= (e) => r("update:colorScheme", e.target.value)
			}, [(K(!0), q(G, null, ou(e.schemes, (e) => (K(), q("option", {
				key: e.name,
				value: e.name
			}, M(e.label), 9, m5))), 128))], 40, p5)])),
			J("label", null, [n[11] ||= hm(" Gene info on ", -1), J("select", {
				value: e.tooltipTrigger,
				onChange: n[4] ||= (e) => r("update:tooltipTrigger", e.target.value)
			}, [...n[10] ||= [J("option", { value: "click" }, "click", -1), J("option", { value: "hover" }, "hover", -1)]], 40, h5)]),
			J("label", null, [
				n[12] ||= hm(" Hide HOGs in fewer than ", -1),
				J("input", {
					type: "number",
					min: "0",
					max: "100",
					step: "10",
					value: e.coverageThreshold,
					onInput: a
				}, null, 40, g5),
				n[13] ||= hm(" % of species ", -1)
			]),
			e.removedCount > 0 ? (K(), q("span", _5, [hm(M(e.removedCount) + " " + M(e.removedCount === 1 ? "HOG" : "HOGs") + " hidden ", 1), J("button", {
				type: "button",
				class: "iham-badge-button",
				onClick: n[5] ||= (e) => r("update:coverageThreshold", 0)
			}, "show all")])) : X("", !0),
			e.legend ? (K(), lm(r5, ge(th({ key: 2 }, e.legend)), null, 16)) : X("", !0)
		])) : X("", !0)]));
	}
}), [["styles", [".iham-toolbar{padding:6px 0 8px;font-size:13px}.iham-toolbar-row{flex-wrap:wrap;align-items:center;gap:6px 16px;display:flex}.iham-toolbar-settings{margin-top:6px}.iham-settings-toggle{font:inherit;border:1px solid var(--iham-muted,#7f8c8d);color:inherit;cursor:pointer;background:0 0;border-radius:3px;padding:1px 8px}.iham-toolbar label{align-items:center;gap:4px;display:inline-flex}.iham-toolbar select,.iham-toolbar input{font:inherit;padding:1px 4px}.iham-toolbar input[type=number]{width:4.5em}.iham-toolbar-level{margin-right:auto}.iham-badge,.iham-notice{background:var(--iham-notice-bg,#d6eaf8);color:var(--iham-notice-fg,#1b4f72);border-radius:3px;align-items:center;gap:4px;padding:1px 6px;font-size:12px;display:inline-flex}.iham-badge-button{font:inherit;color:inherit;cursor:pointer;background:0 0;border:none;padding:0;text-decoration:underline}"]]]), t7 = { key: 0 }, n7 = { key: 1 }, r7 = { key: 0 }, i7 = { class: "iham-muted" }, a7 = /* @__PURE__ */ _c({
	__name: "NodeMenu",
	props: {
		node: { type: Object },
		collapsed: { type: Boolean },
		frozenAt: { type: [Number, null] }
	},
	emits: [
		"toggleCollapse",
		"freeze",
		"unfreeze"
	],
	setup(e, { emit: t }) {
		let n = t;
		return (t, r) => (K(), q("ul", null, [
			e.node.children.length ? (K(), q("li", t7, [J("button", {
				type: "button",
				class: "iham-link-button",
				onClick: r[0] ||= (e) => n("toggleCollapse")
			}, M(e.collapsed ? "Expand node" : "Collapse node"), 1)])) : X("", !0),
			e.frozenAt === null ? (K(), q("li", n7, [J("button", {
				type: "button",
				class: "iham-link-button",
				onClick: r[1] ||= (e) => n("freeze")
			}, "Freeze at this node")])) : (K(), q(G, { key: 2 }, [J("li", null, [J("button", {
				type: "button",
				class: "iham-link-button",
				onClick: r[2] ||= (e) => n("unfreeze")
			}, "Unfreeze the tree")]), e.frozenAt === e.node.id ? X("", !0) : (K(), q("li", r7, [J("button", {
				type: "button",
				class: "iham-link-button",
				onClick: r[3] ||= (e) => n("freeze")
			}, "Re-freeze tree at this node")]))], 64)),
			J("li", i7, M(e.node.leafNames.length) + " species", 1)
		]));
	}
}), o7 = "bold 12px sans-serif", s7 = (e) => e.length * 7.5;
function c7(e) {
	let t = typeof document < "u" ? document.createElement("canvas").getContext("2d") : null;
	if (!t) return s7;
	t.font = o7, t.font = e;
	let n = /* @__PURE__ */ new Map();
	return (e) => {
		let r = n.get(e);
		return r === void 0 && (r = t.measureText(e).width, n.set(e, r)), r;
	};
}
function l7(e, t, n) {
	if (n(e) <= t) return e;
	let r = 0, i = e.length;
	for (; r < i;) {
		let a = r + i + 1 >> 1;
		n(`${e.slice(0, a).trimEnd()}…`) <= t ? r = a : i = a - 1;
	}
	return r > 0 ? `${e.slice(0, r).trimEnd()}…` : "…";
}
// src/components/SpeciesTree.vue?vue&type=script&setup=true&lang.ts
var u7 = ["width", "height"], d7 = { class: "iham-tree-links" }, f7 = ["d"], p7 = [
	"transform",
	"aria-label",
	"aria-selected",
	"onMouseenter",
	"onClick"
], m7 = ["y", "height"], h7 = {
	key: 0,
	class: "iham-tree-marker",
	d: "M-4,0L4,-5L4,5Z"
}, g7 = ["r"], _7 = {
	key: 2,
	class: "iham-tree-label",
	x: "9",
	dy: "0.35em"
}, e9 = ["x", "y"], t9 = 30, n9 = 10, r9 = /*#__PURE__*/ tx(/* @__PURE__ */ _c({
	__name: "SpeciesTree",
	props: {
		layout: { type: Object },
		width: { type: Number },
		rowHeight: { type: Number },
		selectedId: { type: [Number, null] },
		frozen: { type: Boolean },
		showInternalLabels: { type: Boolean }
	},
	emits: ["hover", "click"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Q(() => Math.min(210, n.width * .6)), a = Q(() => Math.max(20, n.width - i.value - 20)), o = Q(() => n.layout.rows.length * n.rowHeight), s = (e) => n9 + e.x * a.value, c = (e) => e.y * n.rowHeight + n.rowHeight / 2, l = (e) => e.node.name.replace(/_/g, " ");
		function u(e) {
			let t = l(e);
			return e.collapsed ? `[Collapsed taxa] ${t.length > 14 ? `${t.slice(0, 11)}...` : t}` : e.isRow ? t.length > t9 ? `${t.slice(0, 27)}...` : t : "";
		}
		let d = /* @__PURE__ */ z(null), f = /* @__PURE__ */ ma(s7), p = "";
		function m() {
			if (!d.value) return;
			let e = getComputedStyle(d.value), t = e.fontFamily ? `bold ${e.fontSize || "12px"} ${e.fontFamily}` : o7;
			t !== p && (p = t, f.value = c7(t));
		}
		function h() {
			p = "", m();
		}
		let g = typeof document < "u" ? document.fonts : void 0;
		ml(() => {
			m(), g?.ready.then(h), g?.addEventListener?.("loadingdone", h);
		}), _l(() => g?.removeEventListener?.("loadingdone", h));
		let _ = Q(() => {
			if (!n.showInternalLabels) return null;
			let e = n.layout.nodes.find((e) => e.node.id === n.selectedId);
			if (!e || e.isRow) return null;
			let t = n9 + a.value, { text: r, right: i } = function(e, t, n, r, i) {
				let a = l7(e, Math.max(0, r - n), i), o = i(a), s = t - 6;
				return {
					text: a,
					right: Math.min(r, Math.max(s, n + o)) - t
				};
			}(l(e), s(e), 2, t - 4, f.value);
			return {
				node: e.node,
				text: r,
				x: s(e) + i,
				y: c(e) - 7
			};
		}), v = Q(() => n.layout.links.map(({ from: e, to: t }) => ({
			key: `${e.node.id}-${t.node.id}`,
			d: `M${s(e)},${c(e)}V${c(t)}H${s(t)}`
		})));
		return (t, n) => (K(), q("svg", {
			ref_key: "svg",
			ref: d,
			class: "iham-tree",
			width: e.width,
			height: o.value,
			role: "tree",
			"aria-label": "Species tree"
		}, [
			J("g", d7, [(K(!0), q(G, null, ou(v.value, (e) => (K(), q("path", {
				key: e.key,
				d: e.d
			}, null, 8, f7))), 128))]),
			(K(!0), q(G, null, ou(e.layout.nodes, (t) => (K(), q("g", {
				key: t.node.id,
				class: he(["iham-tree-node", {
					"is-selected": t.node.id === e.selectedId,
					"is-leaf": t.isRow && !t.collapsed,
					"is-collapsed": t.collapsed,
					"is-frozen": e.frozen && t.node.id === e.selectedId
				}]),
				transform: `translate(${s(t)},${c(t)})`,
				role: "treeitem",
				"aria-label": t.node.name,
				"aria-selected": t.node.id === e.selectedId,
				onMouseenter: (e) => r("hover", t.node),
				onClick: (e) => r("click", t.node, e)
			}, [
				J("title", null, M(t.node.name), 1),
				J("rect", {
					class: "iham-tree-hit",
					x: "-6",
					y: -e.rowHeight / 2,
					width: 12,
					height: e.rowHeight
				}, null, 8, m7),
				t.collapsed ? (K(), q("path", h7)) : (K(), q("circle", {
					key: 1,
					class: "iham-tree-marker",
					r: t.node.id === e.selectedId ? 6 : 4
				}, null, 8, g7)),
				u(t) ? (K(), q("text", _7, M(u(t)), 1)) : X("", !0)
			], 42, p7))), 128)),
			_.value ? (K(), q("text", {
				key: 0,
				class: "iham-tree-label iham-tree-internal-label",
				x: _.value.x,
				y: _.value.y,
				"text-anchor": "end",
				onMouseenter: n[0] ||= (e) => r("hover", _.value.node),
				onClick: n[1] ||= (e) => r("click", _.value.node, e)
			}, M(_.value.text), 41, e9)) : X("", !0)
		], 8, u7));
	}
}), [["styles", [".iham-tree{-webkit-user-select:none;user-select:none;font-size:12px;display:block}.iham-tree-links path{fill:none;stroke:var(--iham-tree-branch,#222);stroke-width:1px}.iham-tree-node{cursor:pointer}.iham-tree-hit{fill:#0000}.iham-tree-marker{fill:var(--iham-tree-node,#34495e)}.iham-tree-node.is-leaf .iham-tree-marker{fill:var(--iham-tree-leaf,#2c3e50)}.iham-tree-node.is-collapsed .iham-tree-marker{fill:gray}.iham-tree-node.is-selected .iham-tree-marker{fill:var(--iham-selected,#e74c3c)}.iham-tree-node.is-frozen .iham-tree-marker{stroke:var(--iham-selected,#e74c3c);stroke-width:2px;fill:var(--iham-bg,#fff)}.iham-tree-label{fill:var(--iham-fg,#222);paint-order:stroke;stroke:var(--iham-bg,#fff);stroke-width:3px;stroke-linejoin:round}.iham-tree-internal-label{cursor:pointer;font-weight:700}.iham-tree-internal-label:hover{text-decoration:underline}.iham-tree-node.is-collapsed .iham-tree-label{fill:gray}.iham-tree-node.is-selected .iham-tree-label{font-weight:700}.iham-tree-node:hover .iham-tree-label{text-decoration:underline}"]]]), i9 = {
	key: 0,
	class: "iham-message iham-error",
	role: "alert"
}, a9 = {
	key: 1,
	class: "iham-message",
	role: "status"
}, o9 = {
	key: 1,
	class: "iham-message iham-warning",
	role: "status"
}, s9 = { class: "iham-header-cell" }, c9 = { class: "iham-tree-cell" }, l9 = { class: "iham-matrix-cell" }, u9 = 16, d9 = 30, f9 = /* @__PURE__ */ function(e, t, n) {
	let r = /* @__PURE__ */ _c(e, t);
	C(r) && (r = s({}, r, t));
	class i extends a1 {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}({
	.../* @__PURE__ */ tx(/* @__PURE__ */ _c({
		__name: "IHam",
		props: {
			orthoxml: { type: String },
			orthoxmlUrl: { type: String },
			speciesTree: { type: String },
			speciesTreeUrl: { type: String },
			geneData: { type: Array },
			geneDataUrl: { type: String },
			augmented: {
				type: Boolean,
				default: void 0
			},
			queryHog: { type: String },
			queryGene: { type: [Number, String] },
			level: { type: String },
			coverageThreshold: {
				default: 0,
				type: Number
			},
			colorScheme: {
				default: "query",
				type: null
			},
			colorSchemes: { type: Object },
			geneColors: { type: Function },
			tooltipTrigger: {
				default: "click",
				type: String
			},
			toolbar: {
				default: "open",
				type: String
			},
			preset: {
				default: "none",
				type: String
			},
			baseUrl: {
				default: "",
				type: String
			},
			links: { type: Object },
			api: { type: Object },
			treeWidth: {
				default: 330,
				type: Number
			},
			rowHeight: {
				default: 20,
				type: Number
			},
			maxHeight: {
				default: "80vh",
				type: String
			},
			showInternalLabels: {
				type: Boolean,
				default: !0
			}
		},
		emits: [
			"update:level",
			"update:coverageThreshold",
			"update:colorScheme",
			"update:tooltipTrigger",
			"node-selected",
			"hogs-hidden",
			"loaded",
			"error"
		],
		setup(e, { expose: t, emit: n }) {
			let r = e, i = n;
			function a(e) {
				return typeof e == "string" ? e.toLowerCase() !== "false" : e;
			}
			let o = Q(() => a(r.showInternalLabels)), { parsed: s, geneData: c, geneMap: l, loading: u, phase: d, error: f, geneDataError: p } = a8(Q(() => ({
				orthoxml: r.orthoxml,
				orthoxmlUrl: r.orthoxmlUrl,
				speciesTree: r.speciesTree,
				speciesTreeUrl: r.speciesTreeUrl,
				geneData: r.geneData,
				geneDataUrl: r.geneDataUrl,
				augmented: a(r.augmented),
				queryHog: r.queryHog
			}))), m = Q(() => s.value ? fb(s.value.tree) : null), h = Q(() => new Map(m.value?.nodes.map((e) => [e.name, e]) ?? [])), g = Q(() => s.value ? ab(s.value.perSpecies) : {});
			H(s, (e) => {
				e && m.value && i("loaded", {
					species: m.value.root.leafNames.length,
					genes: Object.keys(e.xrefs).length,
					augmented: e.augmented
				});
			}), H(f, (e) => e && i("error", e));
			let _ = /* @__PURE__ */ ma(null), v = /* @__PURE__ */ z(null), y = /* @__PURE__ */ z(/* @__PURE__ */ new Set()), b = /* @__PURE__ */ z(r.coverageThreshold), x = /* @__PURE__ */ z(r.colorScheme), S = /* @__PURE__ */ z(r.tooltipTrigger);
			H(/* @__PURE__ */ io(r, "coverageThreshold"), (e) => b.value = e), H(/* @__PURE__ */ io(r, "colorScheme"), (e) => x.value = e), H(/* @__PURE__ */ io(r, "tooltipTrigger"), (e) => S.value = e);
			function C(e, { force: t = !1 } = {}) {
				(v.value === null || t) && _.value?.id !== e.id && (_.value = e, i("update:level", e.name), i("node-selected", {
					name: e.name,
					isLeaf: !e.children.length,
					species: e.leafNames
				}));
			}
			function w(e) {
				return e ? h.value.get(e) : void 0;
			}
			function T(e) {
				C(e, { force: !0 }), fe = e.id, os(pe);
			}
			H(m, (e) => {
				y.value = /* @__PURE__ */ new Set(), v.value = null, _.value = null, e && T(w(r.level) ?? e.root);
			}), H(/* @__PURE__ */ io(r, "level"), (e) => {
				let t = w(e);
				t && t.id !== _.value?.id && T(t);
			});
			let E = Q(() => {
				let e = new Set(s.value?.queryMembers ?? []);
				return r.queryGene !== void 0 && r.queryGene !== "" && e.add(Number(r.queryGene)), e;
			}), ee = Q(() => {
				let e = s.value, t = m.value, n = _.value;
				return !e || !t || !n ? null : ob({
					perSpecies: e.perSpecies,
					maxima: g.value,
					species: t.root.leafNames,
					level: n.name,
					coverageThreshold: b.value,
					geneData: l.value,
					hogMetadata: e.augmented ? e.hogMetadata : null
				});
			});
			H(() => ee.value, (e, t) => {
				e && (e.level !== t?.level || e.removed.join() !== t.removed.join()) && (e.removed.length || t?.removed.length) && i("hogs-hidden", {
					level: e.level,
					hogs: e.hidden
				});
			});
			let D = Q(() => m.value ? pb(m.value.root, y.value) : null), O = Q(() => D.value && _.value ? function(e, t) {
				let n = new Set(t.leafNames), r = -1, i = -1;
				return e.rows.forEach((e, t) => {
					n.has(e.node.leafNames[0]) && (r < 0 && (r = t), i = t + 1);
				}), r < 0 ? {
					start: 0,
					end: 0
				} : {
					start: r,
					end: i
				};
			}(D.value, _.value) : {
				start: 0,
				end: 0
			}), te = Q(() => {
				let e = O.value.start;
				if (e === 0) return 0;
				let t = d9 + (e - .5) * r.rowHeight - le.value.top;
				return Math.max(0, Math.round(t - d9 / 2));
			}), k = Q(() => {
				let e = r.colorSchemes;
				if (typeof e == "string") try {
					e = JSON.parse(e);
				} catch {
					console.warn("iHam: color-schemes is not valid JSON"), e = void 0;
				}
				return function(e) {
					let t = {
						...h6,
						...e
					};
					return Object.fromEntries(Object.entries(t).filter((e) => !!e[1]?.label));
				}(e && typeof e == "object" ? e : void 0);
			}), ne = Q(() => tb(k.value, c.value).map((e) => ({
				name: e,
				label: k.value[e].label
			}))), re = Q(() => r.geneColors ? { color: r.geneColors } : nb(k.value[x.value], c.value, (e) => E.value.has(e))), ie = Q(() => {
				let e = r.preset === "oma" ? sb(r.baseUrl) : cb;
				return {
					links: {
						...e.links,
						...r.links
					},
					api: {
						...e.api,
						...r.api
					}
				};
			});
			function A(e) {
				b.value = e, i("update:coverageThreshold", e);
			}
			function ae(e) {
				x.value = e, i("update:colorScheme", e);
			}
			function oe(e) {
				S.value = e, i("update:tooltipTrigger", e);
			}
			let se = /* @__PURE__ */ z(null), ce = /* @__PURE__ */ z(null), le = /* @__PURE__ */ z({
				left: 0,
				top: 0,
				width: 0,
				height: 0
			}), de, fe = null;
			function pe() {
				let e = se.value, t = D.value?.nodes.find((e) => e.node.id === fe);
				if (!e || !t) return;
				fe = null;
				let n = e.clientHeight - d9;
				e.scrollTop = Math.max(0, t.y * r.rowHeight + r.rowHeight / 2 - n / 2), me();
			}
			function me() {
				let e = se.value;
				e && (le.value = {
					left: e.scrollLeft,
					top: e.scrollTop,
					width: e.clientWidth,
					height: e.clientHeight
				});
			}
			H(se, (e, t) => {
				de?.disconnect(), t?.removeEventListener("scroll", me), e && (e.addEventListener("scroll", me, { passive: !0 }), de = new ResizeObserver(me), de.observe(e), os(() => {
					me(), pe();
				}));
			}), _l(() => de?.disconnect());
			let he = Q(() => Math.max((ee.value?.totalSlots ?? 0) * u9, 1)), ge = Q(() => (D.value?.rows.length ?? 0) * r.rowHeight), _e = Q(() => ({
				x: le.value.left,
				y: le.value.top,
				width: Math.max(0, le.value.width - r.treeWidth),
				height: Math.max(0, le.value.height - d9)
			})), j = /* @__PURE__ */ ma(null), et = /* @__PURE__ */ z(0);
			function tt(e) {
				let t = ce.value.getBoundingClientRect();
				if (et.value = t.width, !e.clientX && !e.clientY && e.target instanceof Element) {
					let n = e.target.getBoundingClientRect();
					return {
						x: n.left - t.left + n.width / 2,
						y: n.bottom - t.top
					};
				}
				return {
					x: e.clientX - t.left,
					y: e.clientY - t.top
				};
			}
			function nt(e, t) {
				j.value = {
					kind: "node",
					node: e,
					...tt(t)
				};
			}
			function rt(e) {
				v.value = null, C(e, { force: !0 }), v.value = e.id, j.value = null;
			}
			function it() {
				v.value = null, j.value = null;
			}
			function at(e, t) {
				S.value === "hover" && (j.value = e ? {
					kind: "gene",
					cell: e,
					passive: !0,
					...tt(t)
				} : null);
			}
			function ot(e, t) {
				S.value === "click" && (j.value = {
					kind: "gene",
					cell: e,
					passive: !1,
					...tt(t)
				});
			}
			function st(e, t) {
				j.value = {
					kind: "hog",
					column: e,
					level: _.value.name,
					title: e.name,
					...tt(t)
				};
			}
			function ct(e) {
				let t = j.value;
				t?.kind === "hog" && (j.value = {
					...t,
					title: e
				});
			}
			H(_, () => {
				j.value?.kind !== "node" && (j.value = null);
			});
			let lt = (e) => l.value.get(e.id)?.protid ?? s.value?.xrefs[e.id] ?? String(e.id);
			return t({
				setLevel(e) {
					let t = w(e);
					return t && T(t), !!t;
				},
				freeze: (e) => {
					let t = e ? w(e) : _.value;
					t && rt(t);
				},
				unfreeze: it
			}), (t, n) => (K(), q("div", {
				ref_key: "rootEl",
				ref: ce,
				class: "iham"
			}, [_a(f) ? (K(), q("div", i9, "Could not load the HOG: " + M(_a(f).message), 1)) : _a(u) || !ee.value || !D.value ? (K(), q("div", a9, [_a(u) ? (K(), q(G, { key: 0 }, [n[3] ||= J("span", {
				class: "iham-spinner",
				"aria-hidden": "true"
			}, null, -1), hm(" " + M(_a(d) === "processing" ? "Processing HOG…" : "Loading…"), 1)], 64)) : (K(), q(G, { key: 1 }, [hm("No data")], 64))])) : (K(), q(G, { key: 2 }, [
				e.toolbar === "hidden" ? X("", !0) : (K(), lm(e7, {
					key: 0,
					collapsible: e.toolbar === "collapsed",
					level: _.value.name,
					frozen: v.value !== null,
					schemes: ne.value,
					"color-scheme": e.geneColors ? null : x.value,
					legend: "legend" in re.value ? re.value.legend : void 0,
					"tooltip-trigger": S.value,
					"coverage-threshold": b.value,
					"removed-count": ee.value.removed.length,
					"onUpdate:colorScheme": ae,
					"onUpdate:tooltipTrigger": oe,
					"onUpdate:coverageThreshold": A,
					onUnfreeze: it
				}, null, 8, [
					"collapsible",
					"level",
					"frozen",
					"schemes",
					"color-scheme",
					"legend",
					"tooltip-trigger",
					"coverage-threshold",
					"removed-count"
				])),
				_a(p) ? (K(), q("div", o9, " Gene data could not be loaded (" + M(_a(p).message) + "); genes are shown without their details. ", 1)) : X("", !0),
				J("div", {
					ref_key: "scroller",
					ref: se,
					class: "iham-scroller",
					style: ue({ maxHeight: e.maxHeight })
				}, [J("div", {
					class: "iham-grid",
					style: ue({
						gridTemplateColumns: `${e.treeWidth}px ${he.value}px`,
						gridTemplateRows: `${d9}px ${ge.value}px`
					})
				}, [
					n[4] ||= J("div", { class: "iham-corner" }, null, -1),
					J("div", s9, [Y(nx, {
						class: "iham-header-markers",
						style: ue(te.value ? { transform: `translateY(${te.value}px)` } : void 0),
						columns: ee.value.columns,
						"cell-width": u9,
						height: d9,
						width: he.value,
						"active-index": j.value?.kind === "hog" ? j.value.column.index : null,
						onSelect: st
					}, null, 8, [
						"style",
						"columns",
						"width",
						"active-index"
					])]),
					J("div", c9, [Y(r9, {
						layout: D.value,
						width: e.treeWidth,
						"row-height": e.rowHeight,
						"selected-id": _.value?.id ?? null,
						frozen: v.value !== null,
						"show-internal-labels": o.value,
						onHover: C,
						onClick: nt
					}, null, 8, [
						"layout",
						"width",
						"row-height",
						"selected-id",
						"frozen",
						"show-internal-labels"
					])]),
					J("div", l9, [Y(sx, {
						view: ee.value,
						rows: D.value.rows,
						"gene-map": _a(l),
						color: re.value.color,
						"cell-width": u9,
						"row-height": e.rowHeight,
						viewport: _e.value,
						"clade-rows": O.value,
						onGeneHover: at,
						onGeneClick: ot
					}, null, 8, [
						"view",
						"rows",
						"gene-map",
						"color",
						"row-height",
						"viewport",
						"clade-rows"
					])])
				], 4)], 4),
				j.value ? (K(), lm(dx, {
					key: j.value.kind,
					x: j.value.x,
					y: j.value.y,
					"container-width": et.value,
					passive: j.value.kind === "gene" && j.value.passive,
					title: j.value.kind === "node" ? j.value.node.name : j.value.kind === "gene" ? lt(j.value.cell) : j.value.title,
					onClose: n[2] ||= (e) => j.value = null
				}, {
					default: tc(() => [j.value.kind === "node" ? (K(), lm(a7, {
						key: 0,
						node: j.value.node,
						collapsed: y.value.has(j.value.node.id),
						"frozen-at": v.value,
						onToggleCollapse: n[0] ||= (e) => function(e) {
							let t = new Set(y.value);
							t.has(e.id) ? t.delete(e.id) : t.add(e.id), y.value = t, j.value = null;
						}(j.value.node),
						onFreeze: n[1] ||= (e) => rt(j.value.node),
						onUnfreeze: it
					}, null, 8, [
						"node",
						"collapsed",
						"frozen-at"
					])) : j.value.kind === "gene" ? (K(), lm(h8, {
						key: 1,
						"gene-id": j.value.cell.id,
						gene: _a(l).get(j.value.cell.id),
						xref: _a(s)?.xrefs[j.value.cell.id],
						endpoints: ie.value
					}, null, 8, [
						"gene-id",
						"gene",
						"xref",
						"endpoints"
					])) : (K(), lm(ax, {
						key: 2,
						column: j.value.column,
						level: j.value.level,
						endpoints: ie.value,
						onResolved: ct
					}, null, 8, [
						"column",
						"level",
						"endpoints"
					]))]),
					_: 1
				}, 8, [
					"x",
					"y",
					"container-width",
					"passive",
					"title"
				])) : X("", !0)
			], 64))], 512));
		}
	}), [["styles", [".iham{font-family:var(--iham-font,system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif);color:var(--iham-fg,#222);background:var(--iham-bg,#fff);--iham-separator:#000;position:relative}.iham-scroller{border-top:1px solid var(--iham-border,#ddd);position:relative;overflow:auto}.iham-grid{display:grid}.iham-corner,.iham-header-cell,.iham-tree-cell{background:var(--iham-bg,#fff);position:sticky}.iham-corner{z-index:3;top:0;left:0}.iham-header-cell{z-index:2;border-bottom:1px solid var(--iham-border,#ddd);top:0}.iham-tree-cell{z-index:2;border-right:1px solid var(--iham-border,#ddd);left:0}.iham-matrix-cell{z-index:1;position:relative}.iham-header-markers{pointer-events:none}.iham-header-markers .iham-header-col{pointer-events:all}.iham-message{color:var(--iham-muted,#7f8c8d);padding:16px}.iham-error{color:#c0392b}.iham-warning{color:sienna;padding:4px 8px}.iham-spinner{vertical-align:-2px;border:2px solid;border-right-color:#0000;border-radius:50%;width:12px;height:12px;animation:.8s linear infinite iham-spin;display:inline-block}@keyframes iham-spin{to{transform:rotate(360deg)}}"]]]),
	inheritAttrs: !1
}), p9 = {
	"update:level": "level",
	"update:coverageThreshold": "coverageThreshold",
	"update:colorScheme": "colorScheme",
	"update:tooltipTrigger": "tooltipTrigger"
}, m9 = (e) => e.replace(/\B([A-Z])/g, "-$1").toLowerCase(), h9 = new Set([
	"update:level",
	"update:coverageThreshold",
	"update:colorScheme",
	"update:tooltipTrigger",
	"node-selected",
	"hogs-hidden",
	"loaded",
	"error"
].flatMap((e) => [e, m9(e)])), g9 = class extends f9 {
	constructor(...e) {
		super(...e);
		for (let [e, t] of Object.entries(p9)) this.addEventListener(e, (e) => {
			this[t] = e.detail;
		});
	}
	dispatchEvent(e) {
		return e instanceof CustomEvent && h9.has(e.type) && Array.isArray(e.detail) && (e = new CustomEvent(e.type, { detail: e.detail[0] })), super.dispatchEvent(e);
	}
};
function _9(e = "i-ham") {
	customElements.get(e) || customElements.define(e, e === "i-ham" ? g9 : class extends g9 {});
}
_9();
export { g9 as IHamElement, lb as fillTemplate, sb as omaEndpoints, _9 as register };

//# sourceMappingURL=iham-element.js.map