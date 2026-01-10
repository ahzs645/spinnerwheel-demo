(function (e) {
  function t(t) {
    for (
      var i, r, o = t[0], l = t[1], c = t[2], u = 0, d = [];
      u < o.length;
      u++
    )
      ((r = o[u]),
        Object.prototype.hasOwnProperty.call(a, r) && a[r] && d.push(a[r][0]),
        (a[r] = 0));
    for (i in l) Object.prototype.hasOwnProperty.call(l, i) && (e[i] = l[i]);
    h && h(t);
    while (d.length) d.shift()();
    return (s.push.apply(s, c || []), n());
  }
  function n() {
    for (var e, t = 0; t < s.length; t++) {
      for (var n = s[t], i = !0, o = 1; o < n.length; o++) {
        var l = n[o];
        0 !== a[l] && (i = !1);
      }
      i && (s.splice(t--, 1), (e = r((r.s = n[0]))));
    }
    return e;
  }
  var i = {},
    a = {
      app: 0,
    },
    s = [];
  function r(t) {
    if (i[t]) return i[t].exports;
    var n = (i[t] = {
      i: t,
      l: !1,
      exports: {},
    });
    return (e[t].call(n.exports, n, n.exports, r), (n.l = !0), n.exports);
  }
  ((r.m = e),
    (r.c = i),
    (r.d = function (e, t, n) {
      r.o(e, t) ||
        Object.defineProperty(e, t, {
          enumerable: !0,
          get: n,
        });
    }),
    (r.r = function (e) {
      ("undefined" !== typeof Symbol &&
        Symbol.toStringTag &&
        Object.defineProperty(e, Symbol.toStringTag, {
          value: "Module",
        }),
        Object.defineProperty(e, "__esModule", {
          value: !0,
        }));
    }),
    (r.t = function (e, t) {
      if ((1 & t && (e = r(e)), 8 & t)) return e;
      if (4 & t && "object" === typeof e && e && e.__esModule) return e;
      var n = Object.create(null);
      if (
        (r.r(n),
        Object.defineProperty(n, "default", {
          enumerable: !0,
          value: e,
        }),
        2 & t && "string" != typeof e)
      )
        for (var i in e)
          r.d(
            n,
            i,
            function (t) {
              return e[t];
            }.bind(null, i),
          );
      return n;
    }),
    (r.n = function (e) {
      var t =
        e && e.__esModule
          ? function () {
              return e["default"];
            }
          : function () {
              return e;
            };
      return (r.d(t, "a", t), t);
    }),
    (r.o = function (e, t) {
      return Object.prototype.hasOwnProperty.call(e, t);
    }),
    (r.p = "/"));
  var o = (window["webpackJsonp"] = window["webpackJsonp"] || []),
    l = o.push.bind(o);
  ((o.push = t), (o = o.slice()));
  for (var c = 0; c < o.length; c++) t(o[c]);
  var h = l;
  (s.push([0, "chunk-vendors"]), n());
})({
  0: function (e, t, n) {
    e.exports = n("56d7");
  },
  "0b9a": function (e, t, n) {
    var i = {
      "./add.svg": "1ebb",
      "./answered.svg": "434d",
      "./arrow-left.svg": "931e",
      "./arrow-no-tail.svg": "7de2",
      "./arrow-tail.svg": "52f5",
      "./arrow.svg": "33a4",
      "./banned.svg": "5969",
      "./bill.svg": "be0d",
      "./check.svg": "fbf4",
      "./chevron-right.svg": "ffbd",
      "./circle-check.svg": "913b",
      "./clear.svg": "91f9",
      "./close.svg": "5765",
      "./cloud-import.svg": "6eb4",
      "./cloud.svg": "805a5",
      "./community.svg": "6fad",
      "./copy-to-another-slide.svg": "a14d",
      "./copy.svg": "8a3d",
      "./correct.svg": "4529",
      "./default-thumbnail.svg": "4871",
      "./delete.svg": "1822",
      "./dislike.svg": "7281",
      "./document-w.svg": "d5d1",
      "./document.svg": "98f2",
      "./donut-w.svg": "22d9",
      "./donut.svg": "d944",
      "./download.svg": "5bd5",
      "./duplicated.svg": "2671",
      "./edit.svg": "9461",
      "./fb.svg": "683c",
      "./file.svg": "dd2a",
      "./folder.svg": "b09e",
      "./gg.svg": "13f9",
      "./google-slides-w.svg": "8182",
      "./google-slides.svg": "6ee4",
      "./grid-4-dots.svg": "5aaa",
      "./grid-9-dots.svg": "300c",
      "./grid-w.svg": "bd51",
      "./hamburger-menu.svg": "c06f",
      "./heading-w.svg": "ed43",
      "./heading.svg": "092f",
      "./heart.svg": "479e",
      "./hide.svg": "7b2e",
      "./image-choice-w.svg": "f7e4",
      "./image-choice.svg": "bb69",
      "./image-w.svg": "bbde",
      "./image.svg": "7df8",
      "./import.svg": "4bab",
      "./inb.svg": "9484",
      "./incorrect.svg": "879b",
      "./info-circle.svg": "4cc1",
      "./information.svg": "2231",
      "./inspiration.svg": "3d8f",
      "./invite.svg": "bcb1",
      "./kebab-menu.svg": "6b85",
      "./key.svg": "0d1c",
      "./laught.svg": "86b9",
      "./like.svg": "78e8",
      "./list-type.svg": "809a",
      "./list-w.svg": "31bc",
      "./list.svg": "b681",
      "./lock.svg": "1413",
      "./logo.svg": "a6bb",
      "./logout.svg": "eacf",
      "./mail.svg": "4451",
      "./minus.svg": "7aa1",
      "./move.svg": "c5ee",
      "./multiple-choice-w.svg": "db8c",
      "./multiple-choice.svg": "1a89",
      "./music-note.svg": "eafd",
      "./name.svg": "a2df",
      "./no-presentation.svg": "1f08",
      "./no-result.svg": "f851",
      "./note.svg": "62bd",
      "./one-by-one-w.svg": "74b1",
      "./one-by-one.svg": "962c",
      "./open-ended-w.svg": "4160",
      "./open-ended.svg": "3dd6",
      "./open-new-window.svg": "be7d",
      "./pause.svg": "e3f7",
      "./payment.svg": "c878",
      "./pending.svg": "36dd",
      "./people.svg": "854e",
      "./phone.svg": "d7f5",
      "./pick-answer-w.svg": "3204",
      "./pick-answer.svg": "500a",
      "./pick-image-w.svg": "1576",
      "./pick-image.svg": "20f2",
      "./piechart-w.svg": "831b",
      "./piechart.svg": "fd3b",
      "./play.svg": "9d85",
      "./polygon.svg": "d36c",
      "./presentation.svg": "502b",
      "./profile.svg": "c022",
      "./q&a-w.svg": "e3cd",
      "./qa.svg": "0f4b",
      "./qr-code-w.svg": "07c9",
      "./qr-code.svg": "25e5",
      "./question.svg": "8d06",
      "./remove.svg": "bafd",
      "./replay.svg": "ad34",
      "./reposition.svg": "4e01",
      "./reset.svg": "6186",
      "./scales-w.svg": "8866",
      "./scales.svg": "9dbd",
      "./search.svg": "0c8d",
      "./setting.svg": "d307",
      "./share-collab.svg": "157a",
      "./share.svg": "3eb8",
      "./slides.svg": "5d75",
      "./spinner-wheel-bg-dark.svg": "2c40",
      "./spinner-wheel-bg-white.svg": "31ff",
      "./spinner-wheel-w.svg": "d68f",
      "./spinner-wheel.svg": "23df",
      "./spinner.svg": "0848",
      "./tutorial.svg": "7c34",
      "./type-answer-w.svg": "d6bc",
      "./type-answer.svg": "a5a7",
      "./type-image.svg": "c976",
      "./unhide.svg": "2347",
      "./user-solid.svg": "f3ce",
      "./wheel-background.svg": "6338",
      "./white-logo.svg": "014c",
      "./word-cloud-w.svg": "5915",
      "./word-cloud.svg": "a813",
      "./youtube-w.svg": "ba3b",
      "./youtube.svg": "30d2",
    };
    function a(e) {
      var t = s(e);
      return n(t);
    }
    function s(e) {
      if (!n.o(i, e)) {
        var t = new Error("Cannot find module '" + e + "'");
        throw ((t.code = "MODULE_NOT_FOUND"), t);
      }
      return i[e];
    }
    ((a.keys = function () {
      return Object.keys(i);
    }),
      (a.resolve = s),
      (e.exports = a),
      (a.id = "0b9a"));
  },
  "1af0": function (e, t, n) {},
  "1dd5": function (e, t, n) {
    e.exports = n.p + "3e6ac42284aed77a63a34dc0f0b801dc.svg";
  },
  "25aa": function (e, t, n) {
    e.exports = n.p + "3305f61dd6f1f9906c7656525e772a2c.svg";
  },
  3279: function (e, t, n) {
    "use strict";

    n("fde4");
  },
  "40a0": function (e, t, n) {
    "use strict";

    n("1af0");
  },
  "40ee": function (module, __webpack_exports__, __webpack_require__) {
    "use strict";

    __webpack_require__.d(__webpack_exports__, "a", function () {
      return Winwheel;
    });
    var core_js_modules_es_array_fill_js__WEBPACK_IMPORTED_MODULE_0__ =
        __webpack_require__("cb29"),
      core_js_modules_es_array_fill_js__WEBPACK_IMPORTED_MODULE_0___default =
        __webpack_require__.n(
          core_js_modules_es_array_fill_js__WEBPACK_IMPORTED_MODULE_0__,
        ),
      core_js_modules_es_regexp_exec_js__WEBPACK_IMPORTED_MODULE_1__ =
        __webpack_require__("ac1f"),
      core_js_modules_es_regexp_exec_js__WEBPACK_IMPORTED_MODULE_1___default =
        __webpack_require__.n(
          core_js_modules_es_regexp_exec_js__WEBPACK_IMPORTED_MODULE_1__,
        ),
      core_js_modules_es_string_split_js__WEBPACK_IMPORTED_MODULE_2__ =
        __webpack_require__("1276"),
      core_js_modules_es_string_split_js__WEBPACK_IMPORTED_MODULE_2___default =
        __webpack_require__.n(
          core_js_modules_es_string_split_js__WEBPACK_IMPORTED_MODULE_2__,
        ),
      core_js_modules_es_string_repeat_js__WEBPACK_IMPORTED_MODULE_3__ =
        __webpack_require__("38cf"),
      core_js_modules_es_string_repeat_js__WEBPACK_IMPORTED_MODULE_3___default =
        __webpack_require__.n(
          core_js_modules_es_string_repeat_js__WEBPACK_IMPORTED_MODULE_3__,
        ),
      gsap__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__("cffa"),
      winwheelToDrawDuringAnimation = null;
    function Animation(e) {
      var t = {
        type: "spinOngoing",
        direction: "clockwise",
        propertyName: null,
        propertyValue: null,
        duration: 10,
        yoyo: !1,
        repeat: null,
        easing: null,
        stopAngle: null,
        spins: null,
        clearTheCanvas: null,
        callbackFinished: null,
        callbackBefore: null,
        callbackAfter: null,
        callbackSound: null,
      };
      for (var n in t)
        null != e && "undefined" !== typeof e[n]
          ? (this[n] = e[n])
          : (this[n] = t[n]);
      if (null != e)
        for (var i in e) "undefined" === typeof this[i] && (this[i] = e[i]);
    }
    function Segment(e) {
      var t = {
        size: null,
        text: "",
        fillStyle: null,
        strokeStyle: null,
        lineWidth: null,
        textFontFamily: null,
        textFontSize: null,
        textFontWeight: null,
        textOrientation: null,
        textAlignment: null,
        textDirection: null,
        textMargin: null,
        textFillStyle: null,
        textStrokeStyle: null,
        textLineWidth: null,
      };
      for (var n in t)
        null != e && "undefined" !== typeof e[n]
          ? (this[n] = e[n])
          : (this[n] = t[n]);
      if (null != e)
        for (var i in e) "undefined" === typeof this[i] && (this[i] = e[i]);
      ((this.startAngle = 0), (this.endAngle = 0));
    }
    function PointerGuide(e) {
      var t = {
        display: !1,
        strokeStyle: "red",
        lineWidth: 3,
      };
      for (var n in t)
        null != e && "undefined" !== typeof e[n]
          ? (this[n] = e[n])
          : (this[n] = t[n]);
    }
    function winwheelTriggerSound() {
      0 ==
        winwheelToDrawDuringAnimation.hasOwnProperty(
          "_lastSoundTriggerNumber",
        ) && (winwheelToDrawDuringAnimation._lastSoundTriggerNumber = 0);
      var callbackSound = winwheelToDrawDuringAnimation.animation.callbackSound,
        currentTriggerNumber = 0;
      ((currentTriggerNumber =
        winwheelToDrawDuringAnimation.getIndicatedSegmentNumber()),
        currentTriggerNumber !=
          winwheelToDrawDuringAnimation._lastSoundTriggerNumber &&
          ("function" === typeof callbackSound
            ? callbackSound()
            : eval(callbackSound),
          (winwheelToDrawDuringAnimation._lastSoundTriggerNumber =
            currentTriggerNumber)));
    }
    function winwheelAnimationLoop() {
      if (winwheelToDrawDuringAnimation) {
        0 != winwheelToDrawDuringAnimation.animation.clearTheCanvas &&
          winwheelToDrawDuringAnimation.ctx.clearRect(
            0,
            0,
            winwheelToDrawDuringAnimation.canvas.width,
            winwheelToDrawDuringAnimation.canvas.height,
          );
        var callbackBefore =
            winwheelToDrawDuringAnimation.animation.callbackBefore,
          callbackAfter = winwheelToDrawDuringAnimation.animation.callbackAfter;
        (null != callbackBefore &&
          ("function" === typeof callbackBefore
            ? callbackBefore(
                winwheelToDrawDuringAnimation.getIndicatedSegment(),
              )
            : eval(callbackBefore)),
          winwheelToDrawDuringAnimation.draw(!1),
          null != callbackAfter &&
            ("function" === typeof callbackAfter
              ? callbackAfter(
                  winwheelToDrawDuringAnimation.getIndicatedSegment(),
                )
              : eval(callbackAfter)),
          winwheelToDrawDuringAnimation.animation.callbackSound &&
            winwheelTriggerSound());
      }
    }
    function winwheelStopAnimation(canCallback) {
      if (0 != canCallback) {
        var callback = winwheelToDrawDuringAnimation.animation.callbackFinished;
        null != callback &&
          ("function" === typeof callback
            ? callback(winwheelToDrawDuringAnimation.getIndicatedSegment())
            : eval(callback));
      }
    }
    function winwheelResize() {
      var e = 40;
      "undefined" !== typeof winwheelToDrawDuringAnimation._responsiveMargin &&
        (e = winwheelToDrawDuringAnimation._responsiveMargin);
      var t = window.innerWidth - e,
        n = winwheelToDrawDuringAnimation._responsiveMinWidth,
        i = winwheelToDrawDuringAnimation._responsiveMinHeight;
      t < n
        ? (t = n)
        : t > winwheelToDrawDuringAnimation._originalCanvasWidth &&
          (t = winwheelToDrawDuringAnimation._originalCanvasWidth);
      var a = t / winwheelToDrawDuringAnimation._originalCanvasWidth;
      if (
        ((winwheelToDrawDuringAnimation.canvas.width =
          winwheelToDrawDuringAnimation._originalCanvasWidth * a),
        winwheelToDrawDuringAnimation._responsiveScaleHeight)
      ) {
        var s = winwheelToDrawDuringAnimation._originalCanvasHeight * a;
        (s < i
          ? (s = i)
          : s > winwheelToDrawDuringAnimation._originalCanvasHeight &&
            (s = winwheelToDrawDuringAnimation._originalCanvasHeight),
          (winwheelToDrawDuringAnimation.canvas.height = s));
      }
      ((winwheelToDrawDuringAnimation.scaleFactor = a),
        winwheelToDrawDuringAnimation.draw());
    }
    function Winwheel(e, t) {
      var n = {
        canvasId: "canvas",
        centerX: null,
        centerY: null,
        outerRadius: null,
        innerRadius: 0,
        numSegments: 1,
        drawMode: "code",
        rotationAngle: 0,
        textFontFamily: "Arial",
        textFontSize: 20,
        textFontWeight: "bold",
        textOrientation: "horizontal",
        textAlignment: "center",
        textDirection: "normal",
        textMargin: null,
        textFillStyle: "black",
        textStrokeStyle: null,
        textLineWidth: 1,
        fillStyle: "silver",
        strokeStyle: "white",
        lineWidth: 1,
        clearTheCanvas: !0,
        drawText: !0,
        pointerAngle: 0,
        responsive: !1,
        scaleFactor: 1,
      };
      for (var i in n)
        null != e && "undefined" !== typeof e[i]
          ? (this[i] = e[i])
          : (this[i] = n[i]);
      if (null != e)
        for (var a in e) "undefined" === typeof this[a] && (this[a] = e[a]);
      (this.canvasId
        ? ((this.canvas = document.getElementById(this.canvasId)),
          this.canvas
            ? (null == this.centerX && (this.centerX = this.canvas.width / 2),
              null == this.centerY && (this.centerY = this.canvas.height / 2),
              null == this.outerRadius &&
                (this.canvas.width < this.canvas.height
                  ? (this.outerRadius = this.canvas.width / 2 - this.lineWidth)
                  : (this.outerRadius =
                      this.canvas.height / 2 - this.lineWidth)),
              (this.ctx = this.canvas.getContext("2d")))
            : ((this.canvas = null), (this.ctx = null)))
        : ((this.canvas = null), (this.ctx = null)),
        (this.segments = new Array(null)));
      for (var s = 1; s <= this.numSegments; s++)
        null != e && e.segments && "undefined" !== typeof e.segments[s - 1]
          ? (this.segments[s] = new Segment(e.segments[s - 1]))
          : (this.segments[s] = new Segment());
      (this.updateSegmentSizes(),
        null === this.textMargin && (this.textMargin = this.textFontSize / 1.7),
        null != e && e.animation && "undefined" !== typeof e.animation
          ? (this.animation = new Animation(e.animation))
          : (this.animation = new Animation()),
        (t = !0),
        null != e && e.pointerGuide && "undefined" !== typeof e.pointerGuide
          ? (this.pointerGuide = new PointerGuide(e.pointerGuide))
          : (this.pointerGuide = new PointerGuide()),
        this.responsive &&
          ((winwheelToDrawDuringAnimation = this),
          (this._originalCanvasWidth = this.canvas.width),
          (this._originalCanvasHeight = this.canvas.height),
          (this._responsiveScaleHeight =
            this.canvas.dataset.responsivescaleheight),
          (this._responsiveMinWidth = this.canvas.dataset.responsiveminwidth),
          (this._responsiveMinHeight = this.canvas.dataset.responsiveminheight),
          (this._responsiveMargin = this.canvas.dataset.responsivemargin),
          window.addEventListener("load", winwheelResize),
          window.addEventListener("resize", winwheelResize)),
        1 == t && this.draw(this.clearTheCanvas));
    }
    ((Winwheel.prototype.updateSegmentSizes = function () {
      if (this.segments) {
        for (var e = 0, t = 0, n = 1; n <= this.numSegments; n++)
          null !== this.segments[n].size && ((e += this.segments[n].size), t++);
        var i = 360 - e,
          a = 0;
        i > 0 && (a = i / (this.numSegments - t));
        for (var s = 0, r = 1; r <= this.numSegments; r++)
          ((this.segments[r].startAngle = s),
            this.segments[r].size ? (s += this.segments[r].size) : (s += a),
            (this.segments[r].endAngle = s));
      }
    }),
      (Winwheel.prototype.clearCanvas = function () {
        this.ctx &&
          this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      }),
      (Winwheel.prototype.draw = function (e) {
        this.ctx &&
          ("undefined" !== typeof e
            ? 1 == e && this.clearCanvas()
            : this.clearCanvas(),
          this.drawSegments(),
          1 == this.drawText && this.drawSegmentText(),
          1 == this.pointerGuide.display && this.drawPointerGuide());
      }),
      (Winwheel.prototype.drawPointerGuide = function () {
        if (this.ctx) {
          var e = this.centerX * this.scaleFactor,
            t = this.centerY * this.scaleFactor,
            n = this.outerRadius * this.scaleFactor;
          (this.ctx.save(),
            this.ctx.translate(e, t),
            this.ctx.rotate(this.degToRad(this.pointerAngle)),
            this.ctx.translate(-e, -t),
            (this.ctx.strokeStyle = this.pointerGuide.strokeStyle),
            (this.ctx.lineWidth = this.pointerGuide.lineWidth),
            this.ctx.beginPath(),
            this.ctx.moveTo(e, t),
            this.ctx.lineTo(e, -n / 4),
            this.ctx.stroke(),
            this.ctx.restore());
        }
      }),
      (Winwheel.prototype.drawSegments = function () {
        if (this.ctx && this.segments)
          for (
            var e = this.centerX * this.scaleFactor,
              t = this.centerY * this.scaleFactor,
              n = this.innerRadius * this.scaleFactor,
              i = this.outerRadius * this.scaleFactor,
              a = 1;
            a <= this.numSegments;
            a++
          ) {
            var s = this.segments[a],
              r = void 0,
              o = void 0,
              l = void 0;
            if (
              ((r = null !== s.fillStyle ? s.fillStyle : this.fillStyle),
              (this.ctx.fillStyle = r),
              (o = null !== s.lineWidth ? s.lineWidth : this.lineWidth),
              (this.ctx.lineWidth = o),
              (l = null !== s.strokeStyle ? s.strokeStyle : this.strokeStyle),
              (this.ctx.strokeStyle = l),
              l || r)
            ) {
              if ((this.ctx.beginPath(), this.innerRadius)) {
                var c =
                    Math.cos(
                      this.degToRad(s.startAngle + this.rotationAngle - 90),
                    ) *
                    (n - o / 2),
                  h =
                    Math.sin(
                      this.degToRad(s.startAngle + this.rotationAngle - 90),
                    ) *
                    (n - o / 2);
                this.ctx.moveTo(e + c, t + h);
              } else this.ctx.moveTo(e, t);
              (this.ctx.arc(
                e,
                t,
                i,
                this.degToRad(s.startAngle + this.rotationAngle - 90),
                this.degToRad(s.endAngle + this.rotationAngle - 90),
                !1,
              ),
                this.innerRadius
                  ? this.ctx.arc(
                      e,
                      t,
                      n,
                      this.degToRad(s.endAngle + this.rotationAngle - 90),
                      this.degToRad(s.startAngle + this.rotationAngle - 90),
                      !0,
                    )
                  : this.ctx.lineTo(e, t),
                r && this.ctx.fill(),
                l && this.ctx.stroke());
            }
          }
      }),
      (Winwheel.prototype.drawSegmentText = function () {
        if (this.ctx)
          for (
            var e,
              t,
              n,
              i,
              a,
              s,
              r,
              o,
              l,
              c,
              h = this.centerX * this.scaleFactor,
              u = this.centerY * this.scaleFactor,
              d = this.outerRadius * this.scaleFactor,
              g = this.innerRadius * this.scaleFactor,
              f = 1;
            f <= this.numSegments;
            f++
          ) {
            this.ctx.save();
            var p = this.segments[f];
            if (p.text) {
              ((e =
                null !== p.textFontFamily
                  ? p.textFontFamily
                  : this.textFontFamily),
                (t =
                  null !== p.textFontSize ? p.textFontSize : this.textFontSize),
                (n =
                  null !== p.textFontWeight
                    ? p.textFontWeight
                    : this.textFontWeight),
                (i =
                  null !== p.textOrientation
                    ? p.textOrientation
                    : this.textOrientation),
                (a =
                  null !== p.textAlignment
                    ? p.textAlignment
                    : this.textAlignment),
                (s =
                  null !== p.textDirection
                    ? p.textDirection
                    : this.textDirection),
                (r = null !== p.textMargin ? p.textMargin : this.textMargin),
                (o =
                  null !== p.textFillStyle
                    ? p.textFillStyle
                    : this.textFillStyle),
                (l =
                  null !== p.textStrokeStyle
                    ? p.textStrokeStyle
                    : this.textStrokeStyle),
                (c =
                  null !== p.textLineWidth
                    ? p.textLineWidth
                    : this.textLineWidth),
                (t *= this.scaleFactor),
                (r *= this.scaleFactor));
              var m = "";
              (null != n && (m += "".concat(n, " ")),
                null != t && (m += "".concat(t, "px ")),
                null != e && (m += e),
                (this.ctx.font = m),
                (this.ctx.fillStyle = o),
                (this.ctx.strokeStyle = l),
                (this.ctx.lineWidth = c));
              var v = p.text.split("\n"),
                w = 0 - t * (v.length / 2) + t / 2;
              "curved" != i || ("inner" != a && "outer" != a) || (w = 0);
              for (var b = 0; b < v.length; b++) {
                if ("reversed" == s) {
                  if ("horizontal" == i) {
                    ((this.ctx.textAlign =
                      "inner" == a
                        ? "right"
                        : "outer" == a
                          ? "left"
                          : "center"),
                      (this.ctx.textBaseline = "middle"));
                    var _ = this.degToRad(
                      p.endAngle -
                        (p.endAngle - p.startAngle) / 2 +
                        this.rotationAngle -
                        90 -
                        180,
                    );
                    (this.ctx.save(),
                      this.ctx.translate(h, u),
                      this.ctx.rotate(_),
                      this.ctx.translate(-h, -u),
                      "inner" == a
                        ? (o && this.ctx.fillText(v[b], h - g - r, u + w),
                          l && this.ctx.strokeText(v[b], h - g - r, u + w))
                        : "outer" == a
                          ? (o && this.ctx.fillText(v[b], h - d + r, u + w),
                            l && this.ctx.strokeText(v[b], h - d + r, u + w))
                          : (o &&
                              this.ctx.fillText(
                                v[b],
                                h - g - (d - g) / 2 - r,
                                u + w,
                              ),
                            l &&
                              this.ctx.strokeText(
                                v[b],
                                h - g - (d - g) / 2 - r,
                                u + w,
                              )),
                      this.ctx.restore());
                  } else if ("vertical" == i) {
                    ((this.ctx.textAlign = "center"),
                      (this.ctx.textBaseline =
                        "inner" == a
                          ? "top"
                          : "outer" == a
                            ? "bottom"
                            : "middle"));
                    var x = p.endAngle - (p.endAngle - p.startAngle) / 2 - 180;
                    ((x += this.rotationAngle),
                      this.ctx.save(),
                      this.ctx.translate(h, u),
                      this.ctx.rotate(this.degToRad(x)),
                      this.ctx.translate(-h, -u));
                    var y = 0;
                    "outer" == a
                      ? (y = u + d - r)
                      : "inner" == a && (y = u + g + r);
                    var A = t - t / 9;
                    if ("outer" == a)
                      for (var S = v[b].length - 1; S >= 0; S--) {
                        var k = v[b].charAt(S);
                        (o && this.ctx.fillText(k, h + w, y),
                          l && this.ctx.strokeText(k, h + w, y),
                          (y -= A));
                      }
                    else if ("inner" == a)
                      for (var j = 0; j < v[b].length; j++) {
                        var D = v[b].charAt(j);
                        (o && this.ctx.fillText(D, h + w, y),
                          l && this.ctx.strokeText(D, h + w, y),
                          (y += A));
                      }
                    else if ("center" == a) {
                      var T = 0;
                      v[b].length > 1 && (T = (A * (v[b].length - 1)) / 2);
                      for (
                        var C = u + g + (d - g) / 2 + T + r,
                          E = v[b].length - 1;
                        E >= 0;
                        E--
                      ) {
                        var W = v[b].charAt(E);
                        (o && this.ctx.fillText(W, h + w, C),
                          l && this.ctx.strokeText(W, h + w, C),
                          (C -= A));
                      }
                    }
                    this.ctx.restore();
                  } else if ("curved" == i) {
                    var F = 0;
                    "inner" == a
                      ? ((F = g + r), (this.ctx.textBaseline = "top"))
                      : "outer" == a
                        ? ((F = d - r),
                          (this.ctx.textBaseline = "bottom"),
                          (F -= t * (v.length - 1)))
                        : "center" == a &&
                          ((F = g + r + (d - g) / 2),
                          (this.ctx.textBaseline = "middle"));
                    var O = 0,
                      M = 0;
                    if (v[b].length > 1) {
                      ((this.ctx.textAlign = "left"), (O = (t / 10) * 4));
                      var R = 100 / F;
                      O *= R;
                      var P = O * v[b].length;
                      M =
                        p.startAngle +
                        ((p.endAngle - p.startAngle) / 2 - P / 2);
                    } else
                      ((M = p.startAngle + (p.endAngle - p.startAngle) / 2),
                        (this.ctx.textAlign = "center"));
                    ((M += this.rotationAngle), (M -= 180));
                    for (var B = v[b].length; B >= 0; B--) {
                      this.ctx.save();
                      var z = v[b].charAt(B);
                      (this.ctx.translate(h, u),
                        this.ctx.rotate(this.degToRad(M)),
                        this.ctx.translate(-h, -u),
                        l && this.ctx.strokeText(z, h, u + F + w),
                        o && this.ctx.fillText(z, h, u + F + w),
                        (M += O),
                        this.ctx.restore());
                    }
                  }
                } else if ("horizontal" == i) {
                  ((this.ctx.textAlign =
                    "inner" == a ? "left" : "outer" == a ? "right" : "center"),
                    (this.ctx.textBaseline = "middle"));
                  var I = this.degToRad(
                    p.endAngle -
                      (p.endAngle - p.startAngle) / 2 +
                      this.rotationAngle -
                      90,
                  );
                  (this.ctx.save(),
                    this.ctx.translate(h, u),
                    this.ctx.rotate(I),
                    this.ctx.translate(-h, -u),
                    "inner" == a
                      ? (o && this.ctx.fillText(v[b], h + g + r, u + w),
                        l && this.ctx.strokeText(v[b], h + g + r, u + w))
                      : "outer" == a
                        ? (o && this.ctx.fillText(v[b], h + d - r, u + w),
                          l && this.ctx.strokeText(v[b], h + d - r, u + w))
                        : (o &&
                            this.ctx.fillText(
                              v[b],
                              h + g + (d - g) / 2 + r,
                              u + w,
                            ),
                          l &&
                            this.ctx.strokeText(
                              v[b],
                              h + g + (d - g) / 2 + r,
                              u + w,
                            )),
                    this.ctx.restore());
                } else if ("vertical" == i) {
                  ((this.ctx.textAlign = "center"),
                    (this.ctx.textBaseline =
                      "inner" == a
                        ? "bottom"
                        : "outer" == a
                          ? "top"
                          : "middle"));
                  var N = p.endAngle - (p.endAngle - p.startAngle) / 2;
                  ((N += this.rotationAngle),
                    this.ctx.save(),
                    this.ctx.translate(h, u),
                    this.ctx.rotate(this.degToRad(N)),
                    this.ctx.translate(-h, -u));
                  var L = 0;
                  "outer" == a
                    ? (L = u - d + r)
                    : "inner" == a && (L = u - g - r);
                  var $ = t - t / 9;
                  if ("outer" == a)
                    for (var q = 0; q < v[b].length; q++) {
                      var U = v[b].charAt(q);
                      (o && this.ctx.fillText(U, h + w, L),
                        l && this.ctx.strokeText(U, h + w, L),
                        (L += $));
                    }
                  else if ("inner" == a)
                    for (var V = v[b].length - 1; V >= 0; V--) {
                      var K = v[b].charAt(V);
                      (o && this.ctx.fillText(K, h + w, L),
                        l && this.ctx.strokeText(K, h + w, L),
                        (L -= $));
                    }
                  else if ("center" == a) {
                    var G = 0;
                    v[b].length > 1 && (G = ($ * (v[b].length - 1)) / 2);
                    for (
                      var H = u - g - (d - g) / 2 - G - r, Y = 0;
                      Y < v[b].length;
                      Y++
                    ) {
                      var X = v[b].charAt(Y);
                      (o && this.ctx.fillText(X, h + w, H),
                        l && this.ctx.strokeText(X, h + w, H),
                        (H += $));
                    }
                  }
                  this.ctx.restore();
                } else if ("curved" == i) {
                  var J = 0;
                  "inner" == a
                    ? ((J = g + r),
                      (this.ctx.textBaseline = "bottom"),
                      (J += t * (v.length - 1)))
                    : "outer" == a
                      ? ((J = d - r), (this.ctx.textBaseline = "top"))
                      : "center" == a &&
                        ((J = g + r + (d - g) / 2),
                        (this.ctx.textBaseline = "middle"));
                  var Q = 0,
                    Z = 0;
                  if (v[b].length > 1) {
                    ((this.ctx.textAlign = "left"), (Q = (t / 10) * 4));
                    var ee = 100 / J;
                    Q *= ee;
                    var te = Q * v[b].length;
                    Z =
                      p.startAngle + ((p.endAngle - p.startAngle) / 2 - te / 2);
                  } else
                    ((Z = p.startAngle + (p.endAngle - p.startAngle) / 2),
                      (this.ctx.textAlign = "center"));
                  Z += this.rotationAngle;
                  for (var ne = 0; ne < v[b].length; ne++) {
                    this.ctx.save();
                    var ie = v[b].charAt(ne);
                    (this.ctx.translate(h, u),
                      this.ctx.rotate(this.degToRad(Z)),
                      this.ctx.translate(-h, -u),
                      l && this.ctx.strokeText(ie, h, u - J + w),
                      o && this.ctx.fillText(ie, h, u - J + w),
                      (Z += Q),
                      this.ctx.restore());
                  }
                }
                w += t;
              }
            }
            this.ctx.restore();
          }
      }),
      (Winwheel.prototype.degToRad = function (e) {
        return 0.017453292519943295 * e;
      }),
      (Winwheel.prototype.setCenter = function (e, t) {
        ((this.centerX = e), (this.centerY = t));
      }),
      (Winwheel.prototype.addSegment = function (e, t) {
        var n,
          i = new Segment(e);
        if ((this.numSegments++, "undefined" !== typeof t)) {
          for (var a = this.numSegments; a > t; a--)
            this.segments[a] = this.segments[a - 1];
          ((this.segments[t] = i), (n = t));
        } else ((this.segments[this.numSegments] = i), (n = this.numSegments));
        return (this.updateSegmentSizes(), this.segments[n]);
      }),
      (Winwheel.prototype.setCanvasId = function (e) {
        e
          ? ((this.canvasId = e),
            (this.canvas = document.getElementById(this.canvasId)),
            this.canvas && (this.ctx = this.canvas.getContext("2d")))
          : ((this.canvasId = null), (this.ctx = null), (this.canvas = null));
      }),
      (Winwheel.prototype.deleteSegment = function (e) {
        if (this.numSegments > 1) {
          if ("undefined" !== typeof e)
            for (var t = e; t < this.numSegments; t++)
              this.segments[t] = this.segments[t + 1];
          ((this.segments[this.numSegments] = void 0),
            this.numSegments--,
            this.updateSegmentSizes());
        }
      }),
      (Winwheel.prototype.windowToCanvas = function (e, t) {
        var n = this.canvas.getBoundingClientRect();
        return {
          x: Math.floor(e - n.left * (this.canvas.width / n.width)),
          y: Math.floor(t - n.top * (this.canvas.height / n.height)),
        };
      }),
      (Winwheel.prototype.getSegmentAt = function (e, t) {
        var n = null,
          i = this.getSegmentNumberAt(e, t);
        return (null !== i && (n = this.segments[i]), n);
      }),
      (Winwheel.prototype.getSegmentNumberAt = function (e, t) {
        var n,
          i,
          a,
          s,
          r = this.windowToCanvas(e, t),
          o = this.centerX * this.scaleFactor,
          l = this.centerY * this.scaleFactor,
          c = this.outerRadius * this.scaleFactor,
          h = this.innerRadius * this.scaleFactor;
        (r.x > o ? ((a = r.x - o), (i = "R")) : ((a = o - r.x), (i = "L")),
          r.y > l ? ((s = r.y - l), (n = "B")) : ((s = l - r.y), (n = "T")));
        var u = s / a,
          d = (180 * Math.atan(u)) / Math.PI,
          g = 0,
          f = Math.sqrt(s * s + a * a);
        if (
          ("T" == n && "R" == i
            ? (g = Math.round(90 - d))
            : "B" == n && "R" == i
              ? (g = Math.round(d + 90))
              : "B" == n && "L" == i
                ? (g = Math.round(90 - d + 180))
                : "T" == n && "L" == i && (g = Math.round(d + 270)),
          0 != this.rotationAngle)
        ) {
          var p = this.getRotationPosition();
          ((g -= p), g < 0 && (g = 360 - Math.abs(g)));
        }
        for (var m = null, v = 1; v <= this.numSegments; v++)
          if (
            g >= this.segments[v].startAngle &&
            g <= this.segments[v].endAngle &&
            f >= h &&
            f <= c
          ) {
            m = v;
            break;
          }
        return m;
      }),
      (Winwheel.prototype.getIndicatedSegment = function () {
        var e = this.getIndicatedSegmentNumber();
        return this.segments[e];
      }),
      (Winwheel.prototype.getIndicatedSegmentNumber = function () {
        var e = 0,
          t = this.getRotationPosition(),
          n = Math.floor(this.pointerAngle - t);
        n < 0 && (n = 360 - Math.abs(n));
        for (var i = 1; i < this.segments.length; i++)
          if (
            n >= this.segments[i].startAngle &&
            n <= this.segments[i].endAngle
          ) {
            e = i;
            break;
          }
        return e;
      }),
      (Winwheel.prototype.getRotationPosition = function () {
        var e = this.rotationAngle;
        if (e >= 0) {
          if (e > 360) {
            var t = Math.floor(e / 360);
            e -= 360 * t;
          }
        } else {
          if (e < -360) {
            var n = Math.ceil(e / 360);
            e -= 360 * n;
          }
          e = 360 + e;
        }
        return e;
      }),
      (Winwheel.prototype.startAnimation = function () {
        if (this.animation) {
          (this.computeAnimation(), (winwheelToDrawDuringAnimation = this));
          var e = new Array(null);
          ((e[this.animation.propertyName] = this.animation.propertyValue),
            (e.yoyo = this.animation.yoyo),
            (e.repeat = this.animation.repeat),
            (e.ease = this.animation.easing),
            (e.onUpdate = winwheelAnimationLoop),
            (e.onComplete = winwheelStopAnimation),
            (this.tween = gsap__WEBPACK_IMPORTED_MODULE_4__["a"].to(
              this,
              this.animation.duration,
              e,
            )));
        }
      }),
      (Winwheel.prototype.stopAnimation = function (e) {
        (winwheelToDrawDuringAnimation &&
          (winwheelToDrawDuringAnimation.tween &&
            winwheelToDrawDuringAnimation.tween.kill(),
          winwheelStopAnimation(e)),
          (winwheelToDrawDuringAnimation = this));
      }),
      (Winwheel.prototype.pauseAnimation = function () {
        this.tween && this.tween.pause();
      }),
      (Winwheel.prototype.resumeAnimation = function () {
        this.tween && this.tween.play();
      }),
      (Winwheel.prototype.computeAnimation = function () {
        this.animation &&
          ("spinOngoing" == this.animation.type
            ? ((this.animation.propertyName = "rotationAngle"),
              null == this.animation.spins && (this.animation.spins = 5),
              null == this.animation.repeat && (this.animation.repeat = -1),
              null == this.animation.easing &&
                (this.animation.easing = "Linear.easeNone"),
              null == this.animation.yoyo && (this.animation.yoyo = !1),
              (this.animation.propertyValue = 360 * this.animation.spins),
              "anti-clockwise" == this.animation.direction &&
                (this.animation.propertyValue =
                  0 - this.animation.propertyValue))
            : "spinToStop" == this.animation.type
              ? ((this.animation.propertyName = "rotationAngle"),
                null == this.animation.spins && (this.animation.spins = 5),
                null == this.animation.repeat && (this.animation.repeat = 0),
                null == this.animation.easing &&
                  (this.animation.easing = "Power3.easeOut"),
                null == this.animation.stopAngle
                  ? (this.animation._stopAngle = Math.floor(
                      359 * Math.random(),
                    ))
                  : (this.animation._stopAngle =
                      360 - this.animation.stopAngle + this.pointerAngle),
                null == this.animation.yoyo && (this.animation.yoyo = !1),
                (this.animation.propertyValue = 360 * this.animation.spins),
                "anti-clockwise" == this.animation.direction
                  ? ((this.animation.propertyValue =
                      0 - this.animation.propertyValue),
                    (this.animation.propertyValue -=
                      360 - this.animation._stopAngle))
                  : (this.animation.propertyValue += this.animation._stopAngle))
              : "spinAndBack" == this.animation.type
                ? ((this.animation.propertyName = "rotationAngle"),
                  null == this.animation.spins && (this.animation.spins = 5),
                  null == this.animation.repeat && (this.animation.repeat = 1),
                  null == this.animation.easing &&
                    (this.animation.easing = "Power2.easeInOut"),
                  null == this.animation.yoyo && (this.animation.yoyo = !0),
                  null == this.animation.stopAngle
                    ? (this.animation._stopAngle = 0)
                    : (this.animation._stopAngle =
                        360 - this.animation.stopAngle),
                  (this.animation.propertyValue = 360 * this.animation.spins),
                  "anti-clockwise" == this.animation.direction
                    ? ((this.animation.propertyValue =
                        0 - this.animation.propertyValue),
                      (this.animation.propertyValue -=
                        360 - this.animation._stopAngle))
                    : (this.animation.propertyValue +=
                        this.animation._stopAngle))
                : this.animation.type);
      }),
      (Winwheel.prototype.getRandomForSegment = function (e) {
        var t = 0;
        if (e && "undefined" !== typeof this.segments[e]) {
          var n = this.segments[e].startAngle,
            i = this.segments[e].endAngle,
            a = i - n - 2;
          a > 0 && (t = n + 1 + Math.floor(Math.random() * a));
        }
        return t;
      }));
  },
  4678: function (e, t, n) {
    var i = {
      "./af": "2bfb",
      "./af.js": "2bfb",
      "./ar": "8e73",
      "./ar-dz": "a356",
      "./ar-dz.js": "a356",
      "./ar-kw": "423e",
      "./ar-kw.js": "423e",
      "./ar-ly": "1cfd",
      "./ar-ly.js": "1cfd",
      "./ar-ma": "0a84",
      "./ar-ma.js": "0a84",
      "./ar-sa": "8230",
      "./ar-sa.js": "8230",
      "./ar-tn": "6d83",
      "./ar-tn.js": "6d83",
      "./ar.js": "8e73",
      "./az": "485c",
      "./az.js": "485c",
      "./be": "1fc1",
      "./be.js": "1fc1",
      "./bg": "84aa",
      "./bg.js": "84aa",
      "./bm": "a7fa",
      "./bm.js": "a7fa",
      "./bn": "9043",
      "./bn-bd": "9686",
      "./bn-bd.js": "9686",
      "./bn.js": "9043",
      "./bo": "d26a",
      "./bo.js": "d26a",
      "./br": "6887",
      "./br.js": "6887",
      "./bs": "2554",
      "./bs.js": "2554",
      "./ca": "d716",
      "./ca.js": "d716",
      "./cs": "3c0d",
      "./cs.js": "3c0d",
      "./cv": "03ec",
      "./cv.js": "03ec",
      "./cy": "9797",
      "./cy.js": "9797",
      "./da": "0f14",
      "./da.js": "0f14",
      "./de": "b469",
      "./de-at": "b3eb",
      "./de-at.js": "b3eb",
      "./de-ch": "bb71",
      "./de-ch.js": "bb71",
      "./de.js": "b469",
      "./dv": "598a",
      "./dv.js": "598a",
      "./el": "8d47",
      "./el.js": "8d47",
      "./en-au": "0e6b",
      "./en-au.js": "0e6b",
      "./en-ca": "3886",
      "./en-ca.js": "3886",
      "./en-gb": "39a6",
      "./en-gb.js": "39a6",
      "./en-ie": "e1d3",
      "./en-ie.js": "e1d3",
      "./en-il": "7333",
      "./en-il.js": "7333",
      "./en-in": "ec2e",
      "./en-in.js": "ec2e",
      "./en-nz": "6f50",
      "./en-nz.js": "6f50",
      "./en-sg": "b7e9",
      "./en-sg.js": "b7e9",
      "./eo": "65db",
      "./eo.js": "65db",
      "./es": "898b",
      "./es-do": "0a3c",
      "./es-do.js": "0a3c",
      "./es-mx": "b5b7",
      "./es-mx.js": "b5b7",
      "./es-us": "55c9",
      "./es-us.js": "55c9",
      "./es.js": "898b",
      "./et": "ec18",
      "./et.js": "ec18",
      "./eu": "0ff2",
      "./eu.js": "0ff2",
      "./fa": "8df4",
      "./fa.js": "8df4",
      "./fi": "81e9",
      "./fi.js": "81e9",
      "./fil": "d69a",
      "./fil.js": "d69a",
      "./fo": "0721",
      "./fo.js": "0721",
      "./fr": "9f26",
      "./fr-ca": "d9f8",
      "./fr-ca.js": "d9f8",
      "./fr-ch": "0e49",
      "./fr-ch.js": "0e49",
      "./fr.js": "9f26",
      "./fy": "7118",
      "./fy.js": "7118",
      "./ga": "5120",
      "./ga.js": "5120",
      "./gd": "f6b4",
      "./gd.js": "f6b4",
      "./gl": "8840",
      "./gl.js": "8840",
      "./gom-deva": "aaf2",
      "./gom-deva.js": "aaf2",
      "./gom-latn": "0caa",
      "./gom-latn.js": "0caa",
      "./gu": "e0c5",
      "./gu.js": "e0c5",
      "./he": "c7aa",
      "./he.js": "c7aa",
      "./hi": "dc4d",
      "./hi.js": "dc4d",
      "./hr": "4ba9",
      "./hr.js": "4ba9",
      "./hu": "5b14",
      "./hu.js": "5b14",
      "./hy-am": "d6b6",
      "./hy-am.js": "d6b6",
      "./id": "5038",
      "./id.js": "5038",
      "./is": "0558",
      "./is.js": "0558",
      "./it": "6e98",
      "./it-ch": "6f12",
      "./it-ch.js": "6f12",
      "./it.js": "6e98",
      "./ja": "079e",
      "./ja.js": "079e",
      "./jv": "b540",
      "./jv.js": "b540",
      "./ka": "201b",
      "./ka.js": "201b",
      "./kk": "6d79",
      "./kk.js": "6d79",
      "./km": "e81d",
      "./km.js": "e81d",
      "./kn": "3e92",
      "./kn.js": "3e92",
      "./ko": "22f8",
      "./ko.js": "22f8",
      "./ku": "2421",
      "./ku.js": "2421",
      "./ky": "9609",
      "./ky.js": "9609",
      "./lb": "440c",
      "./lb.js": "440c",
      "./lo": "b29d",
      "./lo.js": "b29d",
      "./lt": "26f9",
      "./lt.js": "26f9",
      "./lv": "b97c",
      "./lv.js": "b97c",
      "./me": "293c",
      "./me.js": "293c",
      "./mi": "688b",
      "./mi.js": "688b",
      "./mk": "6909",
      "./mk.js": "6909",
      "./ml": "02fb",
      "./ml.js": "02fb",
      "./mn": "958b",
      "./mn.js": "958b",
      "./mr": "39bd",
      "./mr.js": "39bd",
      "./ms": "ebe4",
      "./ms-my": "6403",
      "./ms-my.js": "6403",
      "./ms.js": "ebe4",
      "./mt": "1b45",
      "./mt.js": "1b45",
      "./my": "8689",
      "./my.js": "8689",
      "./nb": "6ce3",
      "./nb.js": "6ce3",
      "./ne": "3a39",
      "./ne.js": "3a39",
      "./nl": "facd",
      "./nl-be": "db29",
      "./nl-be.js": "db29",
      "./nl.js": "facd",
      "./nn": "b84c",
      "./nn.js": "b84c",
      "./oc-lnc": "167b",
      "./oc-lnc.js": "167b",
      "./pa-in": "f3ff",
      "./pa-in.js": "f3ff",
      "./pl": "8d57",
      "./pl.js": "8d57",
      "./pt": "f260",
      "./pt-br": "d2d4",
      "./pt-br.js": "d2d4",
      "./pt.js": "f260",
      "./ro": "972c",
      "./ro.js": "972c",
      "./ru": "957c",
      "./ru.js": "957c",
      "./sd": "6784",
      "./sd.js": "6784",
      "./se": "ffff",
      "./se.js": "ffff",
      "./si": "eda5",
      "./si.js": "eda5",
      "./sk": "7be6",
      "./sk.js": "7be6",
      "./sl": "8155",
      "./sl.js": "8155",
      "./sq": "c8f3",
      "./sq.js": "c8f3",
      "./sr": "cf1e",
      "./sr-cyrl": "13e9",
      "./sr-cyrl.js": "13e9",
      "./sr.js": "cf1e",
      "./ss": "52bd",
      "./ss.js": "52bd",
      "./sv": "5fbd",
      "./sv.js": "5fbd",
      "./sw": "74dc",
      "./sw.js": "74dc",
      "./ta": "3de5",
      "./ta.js": "3de5",
      "./te": "5cbb",
      "./te.js": "5cbb",
      "./tet": "576c",
      "./tet.js": "576c",
      "./tg": "3b1b",
      "./tg.js": "3b1b",
      "./th": "10e8",
      "./th.js": "10e8",
      "./tk": "5aff",
      "./tk.js": "5aff",
      "./tl-ph": "0f38",
      "./tl-ph.js": "0f38",
      "./tlh": "cf75",
      "./tlh.js": "cf75",
      "./tr": "0e81",
      "./tr.js": "0e81",
      "./tzl": "cf51",
      "./tzl.js": "cf51",
      "./tzm": "c109",
      "./tzm-latn": "b53d",
      "./tzm-latn.js": "b53d",
      "./tzm.js": "c109",
      "./ug-cn": "6117",
      "./ug-cn.js": "6117",
      "./uk": "ada2",
      "./uk.js": "ada2",
      "./ur": "5294",
      "./ur.js": "5294",
      "./uz": "2e8c",
      "./uz-latn": "010e",
      "./uz-latn.js": "010e",
      "./uz.js": "2e8c",
      "./vi": "2921",
      "./vi.js": "2921",
      "./x-pseudo": "fd7e",
      "./x-pseudo.js": "fd7e",
      "./yo": "7f33",
      "./yo.js": "7f33",
      "./zh-cn": "5c3a",
      "./zh-cn.js": "5c3a",
      "./zh-hk": "49ab",
      "./zh-hk.js": "49ab",
      "./zh-mo": "3a6c",
      "./zh-mo.js": "3a6c",
      "./zh-tw": "90ea",
      "./zh-tw.js": "90ea",
    };
    function a(e) {
      var t = s(e);
      return n(t);
    }
    function s(e) {
      if (!n.o(i, e)) {
        var t = new Error("Cannot find module '" + e + "'");
        throw ((t.code = "MODULE_NOT_FOUND"), t);
      }
      return i[e];
    }
    ((a.keys = function () {
      return Object.keys(i);
    }),
      (a.resolve = s),
      (e.exports = a),
      (a.id = "4678"));
  },
  "4c5d": function (e, t, n) {
    e.exports = n.p + "media/spinner-wheel-celebration.89c51ecc.mp3";
  },
  "4fc0": function (e, t, n) {},
  5584: function (e, t, n) {
    "use strict";

    n("4fc0");
  },
  "56d7": function (e, t, n) {
    "use strict";

    n.r(t);
    (n("e260"), n("e6cf"), n("cca6"), n("a79d"));
    var i = n("2b0e"),
      a = function () {
        var e = this,
          t = e.$createElement,
          i = e._self._c || t;
        return i(
          "div",
          {
            attrs: {
              id: "aha-spinner-wheel",
            },
          },
          [
            i("canvas", {
              attrs: {
                id: "firework-canvas",
              },
            }),
            i(
              "div",
              {
                staticClass: "nav-action",
              },
              [
                e.showAction
                  ? i(
                      "ul",
                      {
                        staticClass: "spinner-wheel-action",
                      },
                      [
                        i(
                          "li",
                          {
                            staticClass: "nav-item",
                          },
                          [
                            i(
                              "a",
                              {
                                staticClass: "nav-link",
                                on: {
                                  click: function (t) {
                                    return e.openConfirmNewData();
                                  },
                                },
                              },
                              [e._v("New")],
                            ),
                          ],
                        ),
                        i(
                          "li",
                          {
                            staticClass: "nav-item",
                          },
                          [
                            i(
                              "a",
                              {
                                staticClass: "nav-link",
                                on: {
                                  click: function (t) {
                                    return e.save();
                                  },
                                },
                              },
                              [e._v("Save")],
                            ),
                          ],
                        ),
                        i(
                          "li",
                          {
                            staticClass: "nav-item",
                          },
                          [
                            i(
                              "a",
                              {
                                staticClass: "nav-link",
                                on: {
                                  click: function (t) {
                                    return e.openShare();
                                  },
                                },
                              },
                              [e._v("Share")],
                            ),
                          ],
                        ),
                      ],
                    )
                  : e._e(),
              ],
            ),
            i(
              "div",
              {
                staticClass: "relative h-full",
              },
              [
                i(
                  "div",
                  {
                    staticClass:
                      "h-full spinner-wheel-table __container horizontal layout",
                  },
                  [
                    "white" === e.variant
                      ? i("aha-svg", {
                          staticClass: "spinner-wheel-table __wrapper",
                          attrs: {
                            "maintain-color": "",
                            name: "spinner-wheel-bg-white",
                            viewBox: "0 0 502 322",
                            width: "800",
                            height: "512",
                          },
                        })
                      : i("aha-svg", {
                          staticClass: "spinner-wheel-table __wrapper",
                          attrs: {
                            "maintain-color": "",
                            name: "spinner-wheel-bg-dark",
                            viewBox: "0 0 502 322",
                            width: "800",
                            height: "512",
                          },
                        }),
                    i("div", {
                      staticClass: "spinner-wheel-table __entries",
                    }),
                    i(
                      "div",
                      {
                        staticClass:
                          "spinner-wheel-table __wheel vertical layout",
                      },
                      [
                        i("img", {
                          staticClass: "bg-spinner-wheel",
                          attrs: {
                            src: n("bc64"),
                            alt: "spinner wheel",
                          },
                        }),
                        i("spinner-wheel"),
                      ],
                      1,
                    ),
                    i(
                      "div",
                      {
                        staticClass:
                          "spinner-wheel-table __entries-box vertical layout",
                      },
                      [
                        i(
                          "div",
                          {
                            staticClass: "spinner-wheel-table __label",
                          },
                          [
                            i("spinner-wheel-label", {
                              attrs: {
                                "show-winner": e.showWinner,
                                "background-color": e.currentStyle,
                                text: e.currentText,
                                variant: e.variant,
                              },
                            }),
                          ],
                          1,
                        ),
                        i("SpinnerWheelEntries", {
                          staticClass: "flex",
                        }),
                      ],
                      1,
                    ),
                    e.showWinner
                      ? i("spinner-wheel-winner-popup", {
                          attrs: {
                            "background-color": e.currentStyle,
                            text: e.currentText,
                            variant: e.variant,
                          },
                        })
                      : e._e(),
                  ],
                  1,
                ),
              ],
            ),
            e.showModalShare
              ? i("Share", {
                  on: {
                    close: function (t) {
                      e.showModalShare = !1;
                    },
                  },
                })
              : e._e(),
            e.showConfirmNewData
              ? i("ConfirmNewData", {
                  on: {
                    close: function (t) {
                      e.showConfirmNewData = !1;
                    },
                  },
                })
              : e._e(),
          ],
          1,
        );
      },
      s = [],
      r = n("1da1"),
      o = n("5530"),
      l =
        (n("96cf"),
        n("d3b7"),
        n("ddb0"),
        n("d81d"),
        n("b0c0"),
        function () {
          var e = this,
            t = e.$createElement,
            i = e._self._c || t;
          return i(
            "div",
            {
              staticClass: "wheel-canvas",
            },
            [
              i("img", {
                staticClass: "wheel-pointer ",
                attrs: {
                  src: n("9fcb"),
                  width: "70",
                },
              }),
              i(
                "div",
                {
                  staticClass: "absolute spin-btn-wrap",
                },
                [
                  i("spinner-wheel-spin-button", {
                    staticClass: "spin-btn",
                    attrs: {
                      "icon-size": 38,
                      disabled: e.wheelSpinning,
                    },
                    on: {
                      spin: function (t) {
                        return e.startSpin(!1);
                      },
                    },
                  }),
                ],
                1,
              ),
              e._m(0),
              i("div", {
                staticClass: "wheel-canvas__shadow",
              }),
            ],
          );
        }),
      c = [
        function () {
          var e = this,
            t = e.$createElement,
            n = e._self._c || t;
          return n(
            "canvas",
            {
              attrs: {
                id: "canvas",
                width: "465",
                height: "465",
              },
            },
            [
              n(
                "p",
                {
                  staticClass: "text-red-500",
                  attrs: {
                    align: "center",
                  },
                },
                [
                  e._v(
                    " Sorry, your browser doesn't support canvas. Please try another. ",
                  ),
                ],
              ),
            ],
          );
        },
      ],
      h =
        (n("cb29"),
        n("c740"),
        n("4de4"),
        n("ac1f"),
        n("5319"),
        n("4d63"),
        n("25f0"),
        n("7129")),
      u = {
        colors: [
          "rgba(78, 170, 241, 1)",
          "rgba(255, 175, 9, 1)",
          "rgba(40, 194, 112, 1)",
          "rgba(253, 93, 161, 1)",
          "rgba(118, 105, 191, 1)",
          "rgba(18, 67, 69, 1)",
          "rgba(156, 162, 174, 1)",
          "rgba(79, 151, 241, 1)",
          "rgba(255, 199, 0, 1)",
          "rgba(40, 194, 129, 1)",
          "rgba(253, 93, 142, 1)",
          "rgba(127, 105, 191, 1)",
          "rgba(37, 43, 53, 1)",
          "rgba(156, 165, 174, 1)",
          "rgba(77, 183, 240, 1)",
          "rgba(255, 156, 16, 1)",
          "rgba(40, 194, 99, 1)",
          "rgba(253, 92, 173, 1)",
          "rgba(110, 105, 191, 1)",
          "rgba(59, 30, 54, 1)",
          "rgba(162, 155, 175, 1)",
          "rgba(116, 76, 242, 1)",
          "rgba(154, 240, 37, 1)",
          "rgba(43, 158, 195, 1)",
          "rgba(253, 152, 89, 1)",
          "rgba(182, 105, 191, 1)",
          "rgba(55, 52, 33, 1)",
          "rgba(155, 170, 174, 1)",
          "rgba(74, 225, 239, 1)",
          "rgba(255, 100, 28, 1)",
        ],
        colorsHex: [
          "4EAAF1",
          "#FFAF09",
          "#28C270",
          "#FF5DA1",
          "#7669BF",
          "#124345",
        ],
        defaultBaseColour: [
          {
            color: "#ffffff",
            textColour: "#313131",
          },
          {
            color: "#c9e6fd",
            textColour: "#313131",
          },
          {
            color: "#fff4da",
            textColour: "#313131",
          },
          {
            color: "#FFEBF8",
            textColour: "#313131",
          },
          {
            color: "#222222",
            textColour: "#ffffff",
          },
          {
            color: "#212a4c",
            textColour: "#ffffff",
          },
          {
            color: "#541330",
            textColour: "#ffffff",
          },
        ],
        lighterColors: [
          "#c7e2f4",
          "#fce4b6",
          "#bee9cd",
          "#fbcadc",
          "#d3cfe5",
          "#b6c3c1",
          "#dedfe0",
          "#c7dcf4",
          "#fcebb6",
          "#bee9d3",
          "#fbcbd7",
          "#d5cfe5",
          "#bbbcbc",
          "#dee0e0",
          "#c7e6f4",
          "#fcddb7",
          "#bee9ca",
          "#fbcae0",
          "#d1cfe5",
          "#c1b8bc",
          "#e0dde0",
          "#d2c7f4",
          "#ddf7bb",
          "#bedee7",
          "#fbdcc8",
          "#e6cee5",
          "#c0beb6",
          "#dee1e0",
          "#c7f2f3",
          "#fccdb7",
        ],
        entriesDefault: [
          {
            name: "Entry 1",
            id: 1,
          },
          {
            name: "Entry 2",
            id: 2,
          },
          {
            name: "Entry 3",
            id: 3,
          },
          {
            name: "Entry 4",
            id: 4,
          },
          {
            name: "Entry 5",
            id: 5,
          },
          {
            name: "Entry 6",
            id: 6,
          },
          {
            name: "Entry 7",
            id: 7,
          },
          {
            name: "Entry 8",
            id: 8,
          },
        ],
      },
      d = function (e) {
        return e ? parseFloat(e).toLocaleString("en") : 0;
      },
      g = function (e, t) {
        return Math.floor(Math.random() * (t - e + 1) + e);
      },
      f = function () {
        for (
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : 5,
            t = "",
            n =
              "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
            i = n.length,
            a = 0;
          a < e;
          a++
        )
          t += n.charAt(Math.floor(Math.random() * i));
        return t;
      },
      p = function () {
        var e = document.getElementById("firework-canvas");
        return e
          ? ((e.confetti =
              e.confetti ||
              h["a"].create(e, {
                resize: !0,
              })),
            e)
          : null;
      },
      m = function () {
        var e = this,
          t = p(),
          n = u.colorsHex.filter(function (e, t) {
            return e && t < 7;
          }),
          i = function () {
            var i = null,
              a = 0,
              s = 250;
            function r(o) {
              (3 === a && (s = 800), i || (i = o));
              var l = o - i;
              (l > s &&
                ((i = null),
                a++,
                t.confetti({
                  startVelocity: 5,
                  spread: 360,
                  ticks: 200,
                  decay: 0.98,
                  particleCount: 80,
                  shapes: ["circle"],
                  colors: n,
                  zIndex: 100,
                  origin: {
                    x: Math.random(),
                    y: Math.random() - 0.3,
                  },
                })),
                (e.myReq = window.requestAnimationFrame(r)));
            }
            e.myReq = window.requestAnimationFrame(r);
          };
        return (
          (e.stopFirework = function () {
            e.myReq &&
              (window.cancelAnimationFrame(e.myReq), (e.myReq = void 0));
          }),
          i(!1),
          e
        );
      },
      v = function (e, t) {
        (t || (t = window.location.href), (e = e.replace(/[\\[\]]/g, "\\$&")));
        var n = new RegExp("[?&]".concat(e, "(=([^&#]*)|&|#|$)")),
          i = n.exec(t);
        return i
          ? i[2]
            ? decodeURIComponent(i[2].replace(/\+/g, " "))
            : ""
          : null;
      },
      w = function (e, t, n) {
        ((e = e || ""),
          (t = t || ""),
          (n = n || ""),
          window.ga && window.ga("send", "event", e, t, n));
      },
      b = {
        formatNumber: d,
        randomIntFromInterval: g,
        makeid: f,
        firework: m,
        initConfettiCanvas: p,
        getParamValue: v,
        gaTrackEvent: w,
      },
      _ = n("40ee"),
      x = function () {
        var e = this,
          t = e.$createElement,
          n = e._self._c || t;
        return n(
          "aha-button",
          {
            staticClass: "spinner-wheel-spin-button",
            attrs: {
              type: "button",
              size: "xs",
              disabled: e.disabled,
            },
            on: {
              click: e.spin,
            },
          },
          [
            n("aha-icon", {
              attrs: {
                name: "play",
                viewBox: "0 0 24 24",
                width: e.iconSize,
                height: e.iconSize,
              },
            }),
          ],
          1,
        );
      },
      y = [],
      A =
        (n("a9e3"),
        {
          props: {
            iconSize: {
              type: Number,
              default: 15,
            },
            disabled: {
              type: Boolean,
              default: !1,
            },
          },
          data: function () {
            return {
              isStarted: !1,
            };
          },
          mounted: function () {},
          methods: {
            spin: function (e) {
              (this.$emit("spin", e),
                b.gaTrackEvent(
                  "Spinner Wheel Page",
                  "Spinner Wheel > Start Spin > Success",
                ));
            },
          },
        }),
      S = A,
      k = (n("5584"), n("2877")),
      j = Object(k["a"])(S, x, y, !1, null, "0500bdde", null),
      D = j.exports,
      T = n("2f62"),
      C = n("ce31"),
      E = n("4c5d"),
      W = 60,
      F = 121,
      O = 26,
      M = {
        1: ["#BC2828"],
        2: ["#D3362A", "#199BD3"],
        3: ["#115FE3", "#D3362A", "#FED103"],
        4: ["#8C01FA", "#FB6D02", "#FEE603", "#62C52F"],
        5: ["#8C01FA", "#D50156", "#FC8E02", "#62C52F", "#115FE3"],
        6: ["#D50156", "#ED4F24", "#FDC702", "#62C52F", "#1581DA", "#5D0AF9"],
        7: [
          "#C4017D",
          "#ED4F24",
          "#FDBA02",
          "#CFDF02",
          "#62C52F",
          "#0A2FF1",
          "#7E04FA",
        ],
        8: [
          "#8D01F8",
          "#CA016F",
          "#FB3501",
          "#FC9E02",
          "#FEE503",
          "#62C52F",
          "#0760ED",
          "#2C13F8",
        ],
        9: [
          "#D10160",
          "#FB2D01",
          "#FF6700",
          "#FED103",
          "#B0DA02",
          "#31AF64",
          "#0F57E5",
          "#460EF8",
          "#9001F1",
        ],
        10: [
          "#D3015A",
          "#FB2C01",
          "#FC7C02",
          "#FED103",
          "#CFDF02",
          "#68C822",
          "#22A0BE",
          "#0719F7",
          "#5D0AF9",
          "#9701E0",
        ],
        11: [
          "#D60153",
          "#FB2B01",
          "#FC7F02",
          "#FDC402",
          "#F0E503",
          "#77D100",
          "#39AD8C",
          "#105DE4",
          "#2A13F8",
          "#6E07F9",
          "#9B01D7",
        ],
        12: [
          "#A701BD",
          "#DB0149",
          "#FA2601",
          "#FB6A02",
          "#FCAB02",
          "#FEDD03",
          "#B6DB02",
          "#61C531",
          "#25A2B7",
          "#0E4BE9",
          "#3B10F8",
          "#8203FA",
        ],
      },
      R = {
        components: {
          SpinnerWheelSpinButton: D,
        },
        data: function () {
          return {
            prevEntries: null,
            theWheel: null,
            wheelPower: 2,
            audioTick: new Audio(C),
            audioCeleb: new Audio(E),
            lastPlay: Date.now(),
            winnerIndex: -1,
          };
        },
        computed: Object(o["a"])(
          {},
          Object(T["b"])({
            entries: function (e) {
              return e.entries;
            },
            wheelSpinning: function (e) {
              return e.wheelSpinning;
            },
            winner: function (e) {
              return e.winner;
            },
          }),
        ),
        watch: {
          entries: function (e) {
            JSON.stringify(e) !== this.prevEntries &&
              (this.initWheel(), (this.prevEntries = JSON.stringify(e)));
          },
        },
        mounted: function () {
          this.initWheel();
        },
        destroyed: function () {
          this.clearWheel();
        },
        methods: {
          initWheel: function () {
            this.startSpin(!0);
          },
          clearWheel: function () {
            null != this.theWheel &&
              (this.theWheel.stopAnimation(!1),
              (this.$store.state.wheelSpinning = !1),
              this.theWheel.clearCanvas());
          },
          drawWheel: function (e) {
            var t = this,
              n =
                arguments.length > 1 && void 0 !== arguments[1]
                  ? arguments[1]
                  : null,
              i = this.entries.map(function (e) {
                return e.name;
              });
            this.entries.length ||
              (i = u.entriesDefault.map(function (e) {
                return e.name;
              }));
            var a,
              s = O - Math.floor(i.length / 4),
              r = F - 1.125 * s;
            a =
              i.length > W
                ? Array(W)
                    .fill(0)
                    .map(function (e, t) {
                      var n = (t / W) * 360;
                      return {
                        fillStyle: "hsla(".concat(n, ", 80%, 50%, 1)"),
                        strokeStyle: "hsla(".concat(n, ", 80%, 50%, 1)"),
                        index: t,
                      };
                    })
                : i.map(function (e, n) {
                    var a = (n / i.length) * 360;
                    return M[i.length]
                      ? {
                          fillStyle: M[i.length][n],
                          text: t.cutText(e, r),
                          fullText: e,
                        }
                      : {
                          fillStyle: "hsla(".concat(a, ", 80%, 50%, 1)"),
                          text: t.cutText(e, r),
                          fullText: e,
                        };
                  });
            var o = 0,
              l = null,
              c = 309,
              h = 360 / a.length;
            if (
              (null != this.winner &&
                (this.winnerIndex = this.findIndexByWinner(this.winner)),
              this.winnerIndex > -1)
            ) {
              var d = this.winnerIndex % a.length;
              l = h * d + h / 2;
            } else {
              var g = Math.floor(Math.random() * a.length);
              l = h * g + h / 2;
            }
            var f = {
              type: "spinToStop",
              duration: 10,
              spins: 7,
              easing: "Power1.easeOut",
              startAngle: o,
              stopAngle: l,
              callbackFinished: this.stopSpin,
              callbackAfter: this.showSegment,
              callbackSound: this.playSound,
              soundTrigger: "segment",
            };
            return (
              e &&
                (f = {
                  type: "spinOngoing",
                  duration: 1e3,
                  spins: 10,
                  easing: "easeNone",
                }),
              new _["a"]({
                pointerAngle: c,
                rotationAngle: n,
                textFillStyle: "white",
                outerRadius: 232,
                innerRadius: 35,
                textFontSize: s,
                textFontFamily: "Nunito, sans-serif",
                textFontWeight: "bold",
                textOrientation: "horizontal",
                textAlignment: "outer",
                textMargin: 17,
                textDirection: "reversed",
                numSegments: a.length,
                segments: a,
                animation: f,
              })
            );
          },
          findIndexByWinner: function (e) {
            return this.entries.findIndex(function (t) {
              return t.id === e.id;
            });
          },
          playSound: function () {
            var e = Date.now();
            e - this.lastPlay < 45 ||
              ((this.lastPlay = e),
              this.audioTick.pause(),
              (this.audioTick.currentTime = 0),
              this.audioTick.play());
          },
          startSpin: function (e) {
            e
              ? this.startAutoSpin()
              : this.entries && this.entries.length
                ? this.startRealSpin(!0)
                : this.startRealSpin(!1);
          },
          startAutoSpin: function () {
            (this.drawAndSpin(!0), (this.$store.state.wheelSpinning = !1));
          },
          startRealSpin: function (e) {
            var t = this;
            return Object(r["a"])(
              regeneratorRuntime.mark(function n() {
                return regeneratorRuntime.wrap(function (n) {
                  while (1)
                    switch ((n.prev = n.next)) {
                      case 0:
                        if (!t.wheelSpinning) {
                          try {
                            ((t.$store.state.wheelSpinning = !0),
                              (t.$store.state.winner =
                                t.entries[
                                  b.randomIntFromInterval(
                                    0,
                                    t.entries.length - 1,
                                  )
                                ]),
                              e && t.drawAndSpin(!0));
                          } catch (i) {}
                          t.drawAndSpin(!1);
                        }
                      case 1:
                      case "end":
                        return n.stop();
                    }
                }, n);
              }),
            )();
          },
          drawAndSpin: function (e) {
            var t = null;
            (null != this.theWheel && (t = this.theWheel.getRotationPosition()),
              this.clearWheel(),
              (this.$store.state.wheelSpinning = !0),
              (this.theWheel = this.drawWheel(e, t)),
              this.theWheel.startAnimation());
          },
          stopSpin: function () {
            var e = this;
            return Object(r["a"])(
              regeneratorRuntime.mark(function t() {
                return regeneratorRuntime.wrap(function (t) {
                  while (1)
                    switch ((t.prev = t.next)) {
                      case 0:
                        ((e.$store.state.wheelSpinning = !1),
                          setTimeout(function () {
                            e.audioCeleb.play();
                          }, 1e3),
                          e.theWheel.stopAnimation(!1),
                          (e.$store.state.showWinner = !0));
                      case 4:
                      case "end":
                        return t.stop();
                    }
                }, t);
              }),
            )();
          },
          showSegment: function (e) {
            if (this.entries && this.entries.length > W) {
              var t = e.index + Math.floor(this.winnerIndex / W) * W,
                n = this.entries[t % this.entries.length];
              n && this.selectSegment(e.fillStyle, n.name);
            } else this.selectSegment(e.fillStyle, e.fullText);
          },
          selectSegment: function (e, t) {
            ((this.$store.state.currentStyle = e),
              (this.$store.state.currentText = t));
          },
          cutText: function (e, t) {
            var n = e,
              i = document.createElement("span");
            if (
              ((i.style.display = "inline"),
              (i.style.visibility = "hidden"),
              (i.style.padding = "0px"),
              document.body.appendChild(i),
              (i.innerHTML = e),
              i.offsetWidth > t)
            ) {
              var a,
                s,
                r = 0,
                o = e.length;
              while ((s = (o - r) >> 1))
                ((a = r + s),
                  (i.innerHTML = "".concat(e.substring(0, a), "...")),
                  i.offsetWidth > t ? (o = a) : (r = a));
              e = e.substring(0, r);
            }
            return (
              document.body.removeChild(i),
              n !== e ? "".concat(e, "...") : e
            );
          },
        },
      },
      P = R,
      B = (n("8ad7"), Object(k["a"])(P, l, c, !1, null, "34105dad", null)),
      z = B.exports,
      I = function () {
        var e = this,
          t = e.$createElement,
          i = e._self._c || t;
        return i(
          "div",
          {
            staticClass: "entries-box vertical layout entries",
          },
          [
            i("div", {
              staticClass: "entries-box __blur",
            }),
            i(
              "div",
              {
                staticClass: "entries-box __header horizontal layout center",
              },
              [
                i(
                  "div",
                  {
                    staticClass: "flex entries-count",
                  },
                  [
                    e._v(" Entries "),
                    i("span", [
                      e._v(e._s(e._f("formatTotalPoint")(e.entries.length))),
                    ]),
                  ],
                ),
              ],
            ),
            i(
              "form",
              {
                staticClass:
                  "entries-box __input-entry horizontal layout center",
                on: {
                  submit: e.submitNewEntry,
                },
              },
              [
                i(
                  "div",
                  {
                    staticClass: "relative flex mr-2",
                  },
                  [
                    i("aha-input", {
                      staticClass: "w-full",
                      attrs: {
                        type: "text",
                        placeholder: "entry1, entry2, ...",
                        classes: "white" === e.variant ? "light" : "dark",
                        maxLength: e.limitEntryLength,
                      },
                      on: {
                        keyup: e.onKeyUpEntryInput,
                      },
                      model: {
                        value: e.newEntry,
                        callback: function (t) {
                          e.newEntry = t;
                        },
                        expression: "newEntry",
                      },
                    }),
                  ],
                  1,
                ),
                i(
                  "aha-button",
                  {
                    attrs: {
                      type: "submit",
                      disabled: e.newEntry.length > e.limitEntryLength,
                    },
                  },
                  [i("span", [e._v("Add")])],
                ),
              ],
              1,
            ),
            i(
              "div",
              {
                staticClass: "flex entries-box __list",
              },
              [
                e.entries.length
                  ? e._e()
                  : i(
                      "p",
                      {
                        staticClass: "text-center text-base-60",
                      },
                      [e._v(" Enter entries separated by a comma ")],
                    ),
                i(
                  "ul",
                  {
                    staticClass: "w-full",
                  },
                  e._l(e.entries, function (t, a) {
                    return i(
                      "li",
                      {
                        key: a,
                        staticClass: "w-full",
                      },
                      [
                        e._v(" " + e._s(t.name) + " "),
                        i("img", {
                          staticClass: "remove-entry",
                          attrs: {
                            src: n("1dd5"),
                            alt: "remove entry",
                          },
                          on: {
                            click: function (t) {
                              return e.clickRemoveEntry(a);
                            },
                          },
                        }),
                      ],
                    );
                  }),
                  0,
                ),
              ],
            ),
          ],
        );
      },
      N = [],
      L =
        (n("498a"),
        n("1276"),
        n("99af"),
        n("a434"),
        {
          components: {},
          data: function () {
            return {
              newEntry: "",
              limitEntryLength: 2500,
            };
          },
          computed: Object(o["a"])(
            {},
            Object(T["b"])({
              variant: function (e) {
                return e.variant;
              },
              entries: function (e) {
                return e.entries;
              },
              winner: function (e) {
                return e.winner;
              },
              wheelSpinning: function (e) {
                return e.wheelSpinning;
              },
            }),
          ),
          destroyed: function () {},
          methods: {
            submitNewEntry: function (e) {
              var t = this;
              return Object(r["a"])(
                regeneratorRuntime.mark(function n() {
                  var i;
                  return regeneratorRuntime.wrap(function (n) {
                    while (1)
                      switch ((n.prev = n.next)) {
                        case 0:
                          if (
                            (e.preventDefault(), t.newEntry && !t.wheelSpinning)
                          ) {
                            n.next = 3;
                            break;
                          }
                          return n.abrupt("return");
                        case 3:
                          if (!t.newEntry || t.newEntry.trim()) {
                            n.next = 5;
                            break;
                          }
                          return n.abrupt("return");
                        case 5:
                          ((i = t.newEntry.split(",")),
                            (i = i.map(function (e) {
                              return {
                                name: e,
                                id: b.makeid(),
                              };
                            })),
                            (t.$store.state.entries =
                              t.$store.state.entries.concat(i)),
                            (t.newEntry = ""),
                            i.length > 1
                              ? b.gaTrackEvent(
                                  "Spinner Wheel Page",
                                  "Spinner Wheel > Entries list > User add multiple entry",
                                )
                              : b.gaTrackEvent(
                                  "Spinner Wheel Page",
                                  "Spinner Wheel > Entries list > User add entry",
                                ));
                        case 10:
                        case "end":
                          return n.stop();
                      }
                  }, n);
                }),
              )();
            },
            clickRemoveEntry: function (e) {
              var t = this;
              return Object(r["a"])(
                regeneratorRuntime.mark(function n() {
                  return regeneratorRuntime.wrap(function (n) {
                    while (1)
                      switch ((n.prev = n.next)) {
                        case 0:
                          if (!t.wheelSpinning) {
                            n.next = 2;
                            break;
                          }
                          return n.abrupt("return");
                        case 2:
                          ((t.$store.state.winner = null),
                            (t.$store.state.currentText = ""),
                            (t.$store.state.currentStyle = ""),
                            t.$store.state.entries.splice(e, 1),
                            b.gaTrackEvent(
                              "Spinner Wheel Page",
                              "Spinner Wheel > Entries list > User remove entry",
                            ));
                        case 7:
                        case "end":
                          return n.stop();
                      }
                  }, n);
                }),
              )();
            },
            onKeyUpEntryInput: function () {
              this.newEntry.length > this.limitEntryLength &&
                (this.newEntry = this.newEntry.substr(
                  0,
                  this.limitEntryLength,
                ));
            },
          },
        }),
      $ = L,
      q = (n("d26f"), Object(k["a"])($, I, N, !1, null, "6dafa38c", null)),
      U = q.exports,
      V = function () {
        var e = this,
          t = e.$createElement,
          n = e._self._c || t;
        return n(
          "div",
          {
            staticClass: "spinner-wheel-label _container",
            class: [
              "--" + e.variant,
              {
                "--initial": !e.text,
                "--winning": e.showWinner,
              },
            ],
            style: {
              "background-color": e.backgroundColor,
            },
          },
          [
            e.text
              ? n(
                  "div",
                  {
                    staticClass: "spinner-wheel-label _text",
                  },
                  [e._v(" " + e._s(e.text) + " ")],
                )
              : n(
                  "div",
                  {
                    staticClass: "spinner-wheel-label _prompt",
                  },
                  [e._v(" Press ▶ to spin the wheel ")],
                ),
          ],
        );
      },
      K = [],
      G = {
        props: {
          text: {
            type: String,
            default: "",
          },
          backgroundColor: {
            type: String,
            default: "",
          },
          showWinner: {
            type: Boolean,
            default: !1,
          },
        },
        computed: Object(o["a"])(
          {},
          Object(T["b"])({
            variant: function (e) {
              return e.variant;
            },
          }),
        ),
      },
      H = G,
      Y = (n("ac83"), Object(k["a"])(H, V, K, !1, null, "27f8e8ca", null)),
      X = Y.exports,
      J = function () {
        var e = this,
          t = e.$createElement,
          n = e._self._c || t;
        return n(
          "div",
          {
            staticClass:
              "spinner-wheel-winner-popup _container animate__bounceIn animate__animated",
            style: {},
            on: {
              click: e.closeWinnerPopup,
            },
          },
          [
            e._m(0),
            n(
              "div",
              {
                staticClass: "spinner-wheel-winner-popup _winner-name",
              },
              [e._v(" The results are in… ")],
            ),
            n("spinner-wheel-label", {
              staticClass: "transform scale-150 _popup rounded-lg",
              attrs: {
                "background-color": e.backgroundColor,
                text: e.text,
                variant: e.variant,
              },
            }),
          ],
          1,
        );
      },
      Q = [
        function () {
          var e = this,
            t = e.$createElement,
            i = e._self._c || t;
          return i(
            "div",
            {
              staticClass: "spinner-wheel-winner-popup _close-icon",
            },
            [
              i("img", {
                attrs: {
                  src: n("25aa"),
                  alt: "close-winner",
                  width: "24",
                },
              }),
            ],
          );
        },
      ],
      Z = {
        components: {
          SpinnerWheelLabel: X,
        },
        props: {
          text: {
            type: String,
            default: "",
          },
          backgroundColor: {
            type: String,
            default: "",
          },
        },
        data: function () {
          return {
            firework: null,
            timeoutClose: null,
          };
        },
        computed: Object(o["a"])(
          {},
          Object(T["b"])({
            variant: function (e) {
              return e.variant;
            },
          }),
        ),
        mounted: function () {
          var e = this;
          this.firework = b.firework();
          var t = this.$el.querySelector(".spinner-wheel-label._container");
          if (t) {
            var n = t.style.backgroundColor;
            t.style.boxShadow = "0px 14px 28px ".concat(
              n.replace(")", ", 0.3)"),
            );
          }
          this.timeoutClose = setTimeout(function () {
            e.$store.state.showWinner &&
              (e.closeWinnerPopup(), (e.timeoutClose = null));
          }, 5e3);
        },
        destroyed: function () {
          (this.timeoutClose &&
            (clearTimeout(this.timeoutClose), (this.timeoutClose = null)),
            this.firework && this.firework.stopFirework());
        },
        methods: {
          closeShowWinner: function () {
            this.$store.state.showWinner = !1;
          },
          closeWinnerPopup: function () {
            (this.closeShowWinner && this.closeShowWinner(),
              this.firework && this.firework.stopFirework());
          },
        },
      },
      ee = Z,
      te = (n("6ed6"), Object(k["a"])(ee, J, Q, !1, null, "b78d1a76", null)),
      ne = te.exports,
      ie = function () {
        var e = this,
          t = e.$createElement,
          n = e._self._c || t;
        return n(
          "transition",
          {
            attrs: {
              name: "modal",
            },
          },
          [
            n(
              "div",
              {
                staticClass: "modal-mask",
              },
              [
                n(
                  "div",
                  {
                    staticClass: "modal-wrapper",
                  },
                  [
                    n(
                      "div",
                      {
                        staticClass: "modal-container",
                      },
                      [
                        n(
                          "div",
                          {
                            staticClass: "modal-header",
                          },
                          [
                            e._t("header", function () {
                              return [
                                e._v(
                                  " Share AhaSlides Spinner Wheel with your friends! ",
                                ),
                              ];
                            }),
                          ],
                          2,
                        ),
                        n(
                          "div",
                          {
                            staticClass: "modal-body",
                          },
                          [
                            e._t("body", function () {
                              return [
                                n(
                                  "div",
                                  {
                                    staticClass: "copy-box",
                                  },
                                  [
                                    n("input", {
                                      staticClass: "input-copy",
                                      attrs: {
                                        type: "text",
                                        readonly: "",
                                        value:
                                          "https://ahaslides.com/features/spinner-wheel/?utm_source=tool_share&utm_medium=share&utm_campaign=spinner_wheel_share",
                                        id: "input-copy",
                                      },
                                    }),
                                    e.copied
                                      ? e._e()
                                      : n(
                                          "aha-button",
                                          {
                                            staticClass: "button-copy",
                                            on: {
                                              click: function (t) {
                                                return e.copyInput();
                                              },
                                            },
                                          },
                                          [e._v("Copy")],
                                        ),
                                    e.copied
                                      ? n(
                                          "aha-button",
                                          {
                                            staticClass: "copied button-copy",
                                            on: {
                                              click: function (t) {
                                                return e.copyInput();
                                              },
                                            },
                                          },
                                          [e._v("Copied")],
                                        )
                                      : e._e(),
                                  ],
                                  1,
                                ),
                              ];
                            }),
                          ],
                          2,
                        ),
                        n(
                          "div",
                          {
                            staticClass: "modal-footer",
                          },
                          [
                            e._t("footer", function () {
                              return [
                                n(
                                  "button",
                                  {
                                    staticClass: "modal-default-button",
                                    on: {
                                      click: function (t) {
                                        return e.$emit("close");
                                      },
                                    },
                                  },
                                  [e._v(" ✕ ")],
                                ),
                              ];
                            }),
                          ],
                          2,
                        ),
                      ],
                    ),
                  ],
                ),
              ],
            ),
          ],
        );
      },
      ae = [],
      se = {
        data: function () {
          return {
            copied: !1,
          };
        },
        methods: {
          copyInput: function () {
            var e = document.getElementById("input-copy");
            (e.select(),
              document.execCommand("copy"),
              (this.copied = !0),
              b.gaTrackEvent(
                "Spinner Wheel Page",
                "Spinner Wheel > Copy link share",
              ));
          },
        },
      },
      re = se,
      oe = (n("3279"), Object(k["a"])(re, ie, ae, !1, null, "d5f46b76", null)),
      le = oe.exports,
      ce = function () {
        var e = this,
          t = e.$createElement,
          n = e._self._c || t;
        return n(
          "transition",
          {
            attrs: {
              name: "modal",
            },
          },
          [
            n(
              "div",
              {
                staticClass: "modal-mask",
              },
              [
                n(
                  "div",
                  {
                    staticClass: "modal-wrapper",
                  },
                  [
                    n(
                      "div",
                      {
                        staticClass: "modal-container",
                      },
                      [
                        n(
                          "div",
                          {
                            staticClass: "modal-header",
                          },
                          [
                            e._t("header", function () {
                              return [
                                e._v(
                                  " Are you sure you want to clear all entries? ",
                                ),
                              ];
                            }),
                          ],
                          2,
                        ),
                        n(
                          "div",
                          {
                            staticClass: "modal-footer",
                          },
                          [
                            e._t("footer", function () {
                              return [
                                n(
                                  "aha-button",
                                  {
                                    staticClass: "ok",
                                    on: {
                                      click: function (t) {
                                        return e.resetData();
                                      },
                                    },
                                  },
                                  [e._v(" OK ")],
                                ),
                                n(
                                  "button",
                                  {
                                    staticClass: "modal-default-button close",
                                    on: {
                                      click: function (t) {
                                        return e.$emit("close");
                                      },
                                    },
                                  },
                                  [e._v(" ✕ ")],
                                ),
                              ];
                            }),
                          ],
                          2,
                        ),
                      ],
                    ),
                  ],
                ),
              ],
            ),
          ],
        );
      },
      he = [],
      ue = {
        data: function () {
          return {};
        },
        methods: {
          resetData: function () {
            ((this.$store.state.entries = []),
              this.$emit("close"),
              (this.$store.state.currentStyle = ""),
              (this.$store.state.currentText = ""),
              (this.$store.state.showWinner = !1),
              b.gaTrackEvent("Spinner Wheel Page", "Spinner Wheel > New data"));
          },
        },
      },
      de = ue,
      ge = (n("40a0"), Object(k["a"])(de, ce, he, !1, null, "41ea6ca6", null)),
      fe = ge.exports,
      pe = n("00e7"),
      me = n.n(pe),
      ve = n("cee4"),
      we = {
        components: {
          SpinnerWheel: z,
          SpinnerWheelEntries: U,
          SpinnerWheelLabel: X,
          SpinnerWheelWinnerPopup: ne,
          Share: le,
          ConfirmNewData: fe,
        },
        data: function () {
          return {
            showAction: !1,
            showModalShare: !1,
            showConfirmNewData: !1,
            isLoading: !1,
          };
        },
        computed: Object(o["a"])(
          {},
          Object(T["b"])({
            variant: function (e) {
              return e.variant;
            },
            showWinner: function (e) {
              return e.showWinner;
            },
            currentStyle: function (e) {
              return e.currentStyle;
            },
            currentText: function (e) {
              return e.currentText;
            },
          }),
        ),
        created: function () {
          this.showAction = b.getParamValue("action");
        },
        methods: {
          openConfirmNewData: function () {
            ((this.showConfirmNewData = !0),
              b.gaTrackEvent(
                "Spinner Wheel Page",
                "Spinner Wheel > Open Confirm New Data",
              ));
          },
          save: function () {
            var e = this;
            return Object(r["a"])(
              regeneratorRuntime.mark(function t() {
                var n, i, a;
                return regeneratorRuntime.wrap(function (t) {
                  while (1)
                    switch ((t.prev = t.next)) {
                      case 0:
                        if (!e.isLoading) {
                          t.next = 2;
                          break;
                        }
                        return t.abrupt("return");
                      case 2:
                        if (
                          ((n = JSON.stringify(e.$store.state.entries)),
                          (i = me.a.get("ahaToken")),
                          i)
                        ) {
                          t.next = 8;
                          break;
                        }
                        (window.parent.postMessage(
                          {
                            func: "parentFunc",
                            message: "save spinner wheel",
                            url: "/save-presentation/?spinnerwheel=true&wheel-data=".concat(
                              n,
                            ),
                          },
                          "*",
                        ),
                          (t.next = 14));
                        break;
                      case 8:
                        return (
                          (a = e.$store.state.entries.map(function (e) {
                            return e.name;
                          })),
                          (e.isLoading = !0),
                          (t.next = 12),
                          ve["a"].post(
                            "https://presenter.ahaslides.com/api/presentation/create/",
                            {
                              name: "Your saved Spinner Wheel",
                              hasDefaultSlide: !1,
                              spinnerWheelEntries: a,
                            },
                            {
                              headers: {
                                Authorization: "Bearer ".concat(i),
                              },
                            },
                          )
                        );
                      case 12:
                        (window.parent.postMessage(
                          {
                            func: "parentFunc",
                            message: "save spinner wheel",
                            url: "/apps/presentations",
                          },
                          "*",
                        ),
                          (e.isLoading = !1));
                      case 14:
                        b.gaTrackEvent(
                          "Spinner Wheel Page",
                          "Spinner Wheel > Save data",
                        );
                      case 15:
                      case "end":
                        return t.stop();
                    }
                }, t);
              }),
            )();
          },
          openShare: function () {
            ((this.showModalShare = !0),
              b.gaTrackEvent(
                "Spinner Wheel Page",
                "Spinner Wheel > Open share",
              ));
          },
        },
      },
      be = we,
      _e = (n("6a5d"), Object(k["a"])(be, a, s, !1, null, "40e91c7c", null)),
      xe = _e.exports,
      ye = b.getParamValue("entries"),
      Ae = [];
    if (ye)
      try {
        Ae = ye.split("|").map(function (e, t) {
          return {
            id: t + 1,
            name: e,
          };
        });
      } catch (je) {}
    i["a"].use(T["a"]);
    var Se = new T["a"].Store({
        state: {
          entries: Ae,
          variant: "white",
          wheelSpinning: !1,
          winner: null,
          currentStyle: "",
          currentText: "",
          showWinner: !1,
        },
        mutations: {},
        actions: {},
        modules: {},
      }),
      ke = n("84fd");
    i["a"].filter("formatTotalPoint", b.formatNumber);
    n("a41b");
    ((i["a"].config.productionTip = !1),
      i["a"].use(ke["a"]),
      (window.AHA_STORYBOOK_VERSION = ke["a"].version),
      new i["a"]({
        store: Se,
        render: function (e) {
          return e(xe);
        },
      }).$mount("#aha-spinner-wheel"));
  },
  "69b3": function (e, t, n) {},
  "6a5d": function (e, t, n) {
    "use strict";

    n("69b3");
  },
  "6ed6": function (e, t, n) {
    "use strict";

    n("8eda");
  },
  8540: function (e, t, n) {},
  "8ad7": function (e, t, n) {
    "use strict";

    n("a209");
  },
  "8eda": function (e, t, n) {},
  "9fcb": function (e, t, n) {
    e.exports = n.p + "172d3668319f74a13a29770d7c394b17.svg";
  },
  a209: function (e, t, n) {},
  a41b: function (e, t, n) {},
  ac83: function (e, t, n) {
    "use strict";

    n("fba2");
  },
  bc64: function (e, t, n) {
    e.exports = n.p + "3de693995590c83ae4022b576c356184.svg";
  },
  ce31: function (e, t, n) {
    e.exports = n.p + "media/spinner-wheel-tick.ed534739.mp3";
  },
  d26f: function (e, t, n) {
    "use strict";

    n("8540");
  },
  fba2: function (e, t, n) {},
  fde4: function (e, t, n) {},
});
