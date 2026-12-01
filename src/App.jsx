import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { EMBEDDED_BACKGROUNDS } from "./embeddedBackgrounds.js";

const CONTROLS = {
  POWER: `power`,
  BLUETOOTH: `bluetooth`,
  EQ_ALARM: `eqAlarm`,
  AURACAST: `auracast`,
  LIGHT: `light`,
  WHITE_NOISE: `whiteNoise`,
  PREVIOUS: `previous`,
  NEXT: `next`,
  PLAY: `play`,
  CENTER_SCREEN: `centerScreen`,
  DIAL: `dial`,
};

const GESTURES = { SHORT: `short`, DOUBLE: `double`, LONG: `long`, ROTATE: `rotate` };

function usePressGesture({
  disabled: e = !1,
  longPressMs: t = 650,
  doublePressMs: n = 260,
  moveTolerancePx: r = 10,
  onShort: i,
  onDouble: a,
  onLong: o,
}) {
  let [s, c] = useState(!1),
    l = useRef(e),
    u = useRef({
      onShort: i,
      onDouble: a,
      onLong: o,
    }),
    d = useRef(null),
    f = useRef(null),
    p = useRef(null),
    m = useRef(!1),
    h = useRef(!1),
    g = useCallback(
      (e, t) => ({
        pointerId: e.pointerId,
        clientX: e.clientX,
        clientY: e.clientY,
        type: t,
      }),
      [],
    );
  (useEffect(() => {
    l.current = e;
  }, [e]),
    useEffect(() => {
      u.current = {
        onShort: i,
        onDouble: a,
        onLong: o,
      };
    }, [i, a, o]));
  let v = useCallback(() => {
      f.current !== null && (clearTimeout(f.current), (f.current = null));
    }, []),
    y = useCallback(() => {
      p.current !== null && (clearTimeout(p.current), (p.current = null));
    }, []),
    b = useCallback(() => {
      ((d.current = null), (h.current = !1), v(), c(!1));
    }, [v]),
    x = useCallback(() => {
      (b(), y(), (m.current = !1));
    }, [y, b]);
  return (
    useEffect(() => {
      e && x();
    }, [x, e]),
    useEffect(() => x, [x]),
    {
      pressHandlers: {
        onPointerDown: useCallback(
          (e) => {
            l.current ||
              (v(),
              (d.current = {
                pointerId: e.pointerId,
                startX: e.clientX,
                startY: e.clientY,
                longPayload: g(e, `long`),
              }),
              (h.current = !1),
              c(!0),
              (f.current = setTimeout(() => {
                l.current ||
                  d.current === null ||
                  ((h.current = !0),
                  y(),
                  (m.current = !1),
                  c(!1),
                  u.current.onLong?.(d.current.longPayload),
                  (d.current = null));
              }, t)));
          },
          [v, y, g, t],
        ),
        onPointerUp: useCallback(
          (e) => {
            let t = d.current;
            if (l.current || t === null || e.pointerId !== t.pointerId) return;
            let i = e.clientX - t.startX,
              a = e.clientY - t.startY,
              o = Math.hypot(i, a) > r,
              s = h.current,
              c = g(e, `short`),
              f = g(e, `double`);
            if ((b(), !s && !o)) {
              if (m.current) {
                (y(), (m.current = !1), l.current || u.current.onDouble?.(f));
                return;
              }
              ((m.current = !0),
                (p.current = setTimeout(() => {
                  ((p.current = null), !l.current && m.current && u.current.onShort?.(c), (m.current = !1));
                }, n)));
            }
          },
          [y, g, n, r, b],
        ),
        onPointerCancel: useCallback(() => {
          b();
        }, [b]),
        onPointerLeave: useCallback(() => {
          b();
        }, [b]),
      },
      isPressed: s,
    }
  );
}
function CenterScreenButton({ disabled: e, children: t }) {
  return (
    <div
      className="center-screen-button"
      aria-label="中心屏幕"
      data-gestures="rotate"
    >
      {t}
    </div>
  );
}
const ASSET_BASE = import.meta.env.BASE_URL + "assets/";
var ICONS_BASE = `${ASSET_BASE}icons/`,
  BACKGROUND_BASE = `${ASSET_BASE}background/`,
  iconUrl = (e) => `${ICONS_BASE}${e}.svg`,
  // 三张关键画面底图（主页橙棕渐变、星空屏保、歌词图案）从早前版本备份内嵌，
  // 避免线上静态资源路径/缓存异常时画面退化为纯黑；其余素材仍走常规路径。
  backgroundUrl = (e) => EMBEDDED_BACKGROUNDS[e] ?? `${BACKGROUND_BASE}${e}.png`,
  PRELOAD_IMAGES = [
    backgroundUrl(`b_background`),
    backgroundUrl(`b_home-watch-clean`),
    backgroundUrl(`b_alarm-setting`),
    backgroundUrl(`b_music-lyrics`),
    backgroundUrl(`b_tone-overlay`),
    backgroundUrl(`b_tws-pairing`),
    backgroundUrl(`b_tws-connected`),
    backgroundUrl(`b_rx-search`),
    backgroundUrl(`b_rx-list`),
    backgroundUrl(`b_rx-joined`),
    backgroundUrl(`b_input-source`),
    backgroundUrl(`b_alarm-closed`),
    backgroundUrl(`b_bluetooth-closed`),
    backgroundUrl(`b_auracast-closed`),
    iconUrl(`alarm`),
    iconUrl(`alarm-toggle-on`),
    iconUrl(`alarm-toggle-off`),
    iconUrl(`battery`),
    iconUrl(`bluetooth`),
    iconUrl(`button-auracast`),
    iconUrl(`button-eq-n-alarm`),
    iconUrl(`button-light`),
    iconUrl(`button-next`),
    iconUrl(`button-previous`),
    iconUrl(`button-return`),
    iconUrl(`button-play-pause`),
    iconUrl(`volume`),
  ];
function HardwareIconButton({
  control: e,
  gestures: t = [GESTURES.SHORT],
  disabled: n = !1,
  active: r = !1,
  label: i,
  iconSrc: a,
  longPressMs: o = 650,
  // 双击判定窗口：默认 260ms。白噪音/闹钟键需要更宽松的窗口，
  // 否则人手双击（间隔常 300~500ms）会被拆成两次短按，先闪一次白噪音编辑。
  doublePressMs: g,
  value: s,
  children: c,
  onGesture: l,
}) {
  let u = (t) => {
      n ||
        !l ||
        l({
          control: e,
          gesture: t,
        });
    },
    d = (e) => t.includes(e),
    { pressHandlers: f, isPressed: p } = usePressGesture({
      disabled: n,
      longPressMs: o,
      doublePressMs: g,
      onShort: d(GESTURES.SHORT) ? () => u(GESTURES.SHORT) : void 0,
      onDouble: d(GESTURES.DOUBLE) ? () => u(GESTURES.DOUBLE) : void 0,
      onLong: d(GESTURES.LONG) ? () => u(GESTURES.LONG) : void 0,
    });
  return (
    <button
      className={`hardware-icon-button ${r ? `is-active` : ``} ${p ? `is-pressed` : ``}`}
      type="button"
      disabled={n}
      aria-pressed={r}
      aria-label={i}
      data-control={e}
      data-gestures={t.join(` `)}
      {...f}
    >
      {[
        a && <img className="hardware-icon-button__icon" src={a} alt="" />,
        c ?? <span className="hardware-icon-button__label">{i}</span>,
        s != null && <span className="hardware-icon-button__value">{s}</span>,
      ]}
    </button>
  );
}
var ce = [
  {
    control: CONTROLS.POWER,
    label: `电源`,
    gestures: [GESTURES.SHORT, GESTURES.LONG],
  },
  {
    control: CONTROLS.BLUETOOTH,
    label: `蓝牙`,
    iconName: `bluetooth`,
    gestures: [GESTURES.SHORT, GESTURES.DOUBLE, GESTURES.LONG],
  },
  {
    control: CONTROLS.EQ_ALARM,
    label: `白噪音 / 闹钟`,
    iconName: `button-eq-n-alarm`,
    gestures: [GESTURES.SHORT, GESTURES.DOUBLE, GESTURES.LONG],
  },
  // 物理按键互换（返回 <-> Auracast）：功能、logo、控件映射一起换位，手势集合不变。
  // 现在「圆形播放区下键」= Auracast（三角 logo），「右侧竖排下键」= 返回（弯箭头）。
  {
    control: CONTROLS.AURACAST,
    label: `Auracast`,
    iconName: `button-auracast`,
    gestures: [GESTURES.SHORT, GESTURES.DOUBLE, GESTURES.LONG],
  },
  {
    control: CONTROLS.LIGHT,
    label: `灯光`,
    iconName: `button-light`,
    gestures: [GESTURES.SHORT, GESTURES.LONG],
  },
  {
    control: CONTROLS.PREVIOUS,
    label: `上一首`,
    iconName: `button-previous`,
    gestures: [GESTURES.SHORT],
  },
  {
    control: CONTROLS.NEXT,
    label: `下一首`,
    iconName: `button-next`,
    gestures: [GESTURES.SHORT],
  },
  {
    control: CONTROLS.PLAY,
    label: `播放`,
    gestures: [GESTURES.SHORT, GESTURES.LONG],
  },
  {
    control: CONTROLS.CENTER_SCREEN,
    label: `返回`,
    iconName: `button-return`,
    // 双击已取消：只保留点按（逐级返回 / 播歌态两屏循环）与长按（进屏保表盘）
    gestures: [GESTURES.SHORT, GESTURES.LONG],
  },
].reduce((e, t) => ((e[t.control] = t), e), {});
function ToneKnob({
  label: e,
  tone: t,
  rotation: n,
  onRotateStart: r,
  onRotateMove: i,
  onRotateEnd: a,
  onWheel: o,
}) {
  return (
    <div
      className={`hardware-tone-knob hardware-tone-knob--${t}`}
      aria-label={e}
      data-tone={t}
      role="slider"
      aria-valuemin={0}
      aria-valuemax={359}
      aria-valuenow={Math.round(((n % 360) + 360) % 360)}
      tabIndex={0}
      onPointerDown={(e) => r(e, t)}
      onPointerMove={(e) => i(e, t)}
      onPointerUp={a}
      onPointerCancel={a}
      onWheel={(e) => o(e, t)}
    >
      {[
        // 固定小点移到旋钮上方：与 0=12 点钟方向一致，作为顶部参考点
        <span className="hardware-tone-knob__pin" aria-hidden="true" />,
        <div
          className="hardware-tone-knob__dial"
          style={{
            "--knob-rotation": `${n}deg`,
          }}
        >
          {<span className="hardware-tone-knob__marker" />}
        </div>,
      ]}
    </div>
  );
}
function HardwareButton({
  item: e,
  activeControl: t,
  disabled: n,
  iconSrc: r,
  onGesture: i,
  value: a,
  children: o,
}) {
  let s = [CONTROLS.POWER, CONTROLS.BLUETOOTH, CONTROLS.AURACAST].includes(e.control) ? 2e3 : 650;
  return (
    <HardwareIconButton
      active={t === e.control}
      control={e.control}
      disabled={n}
      // 白噪音/闹钟键：双击窗口放宽到 500ms，保证「双击 → 直接进闹钟编辑」，
      // 不会先闪一屏白噪音编辑（人手双击通常 300~500ms）。
      // 返回键：双击已取消，窗口压到 0 —— 连续点按的每一下都独立生效、逐下循环切换。
      doublePressMs={
        e.control === CONTROLS.EQ_ALARM ? 500 : e.control === CONTROLS.CENTER_SCREEN ? 0 : void 0
      }
      gestures={e.gestures}
      iconSrc={r}
      label={e.label}
      longPressMs={s}
      onGesture={i}
      value={a}
    >
      {o}
    </HardwareIconButton>
  );
}
function HardwarePanel({
  powered: e,
  activeControl: t,
  disabled: n,
  inputSource: r,
  eqPreset: i,
  auracastMode: a,
  lightEnabled: o,
  isPlaying: s,
  onControlGesture: c,
  onToneChange: l,
  toneValues,
}) {
  // 旋钮角度由 EQ 数值直接驱动：-6 → -120°（8 点），0 → 0°（12 点），+6 → +120°（4 点）
  let u = !!n,
    p = useRef(null),
    m = useRef({
      bass: 0,
      treble: 0,
    }),
    toneRef = useRef(toneValues),
    h = {
      [CONTROLS.BLUETOOTH]: r,
      [CONTROLS.EQ_ALARM]: i,
      [CONTROLS.AURACAST]: a,
      [CONTROLS.LIGHT]: o ? `ON` : `OFF`,
      [CONTROLS.PLAY]: s ? `PLAY` : `PAUSE`,
    },
    g = (e) => {
      u || !c || c(e);
    },
    v = (e, t) => {
      let n = t.getBoundingClientRect(),
        r = n.left + n.width / 2,
        i = n.top + n.height / 2;
      return Math.atan2(e.clientY - i, e.clientX - r) * (180 / Math.PI) + 90;
    },
    b = (e, t) => {
      let n = e - t;
      return (n > 180 && (n -= 360), n < -180 && (n += 360), n);
    },
    x = (e, t) => {
      // 统一角度比例：每档 20°，范围 -120°（-6，8 点）~ +120°（+6，4 点），0° 为 12 点
      let cur = toneRef.current?.[e] ?? 0;
      m.current[e] += t;
      let steps = Math.trunc(m.current[e] / 20);
      if (steps !== 0) {
        m.current[e] -= steps * 20;
        let allowed = Math.max(-6 - cur, Math.min(6 - cur, steps));
        // 到达端点后丢弃继续同向的累积，避免反向旋转时先空转
        if (cur + steps > 6 || cur + steps < -6) m.current[e] = 0;
        l?.({
          tone: e,
          delta: allowed,
        });
        return;
      }
      l?.({
        tone: e,
        delta: 0,
      });
    },
    ee = (e, t) => {
      if (u) return;
      let n = e.currentTarget.querySelector(`.hardware-tone-knob__dial`);
      ((p.current = {
        tone: t,
        pointerId: e.pointerId,
        angle: v(e, n),
      }),
        e.currentTarget.setPointerCapture(e.pointerId));
    },
    C = (e, t) => {
      let n = p.current;
      if (!n || n.tone !== t || n.pointerId !== e.pointerId) return;
      let r = v(e, e.currentTarget.querySelector(`.hardware-tone-knob__dial`));
      (x(t, b(r, n.angle)), (n.angle = r));
    },
    te = () => {
      p.current = null;
    },
    ne = (e, t) => {
      u || (e.preventDefault(), x(t, e.deltaY * 0.18));
    },
    re = (t) => u || (!e && t !== CONTROLS.POWER),
    ie = (e, n) => {
      let r = ce[e];
      return (
        <HardwareButton
          activeControl={t}
          disabled={re(e)}
          iconSrc={r.iconName ? iconUrl(r.iconName) : void 0}
          item={r}
          onGesture={g}
          value={h[e]}
        >
          {n}
        </HardwareButton>
      );
    };
  toneRef.current = toneValues;
  return (
    <section
      className={`hardware-panel ${e ? `is-powered` : `is-off`} ${u ? `is-disabled` : ``}`}
      aria-label="硬件控制面板"
      data-active-control={t ?? ``}
    >
      {
        <div className="hardware-panel__board" aria-label="主要按键区">
          {[
            <ToneKnob
              label="Bass 旋钮"
              tone="bass"
              rotation={(toneValues?.bass ?? 0) * 20}
              onRotateStart={ee}
              onRotateMove={C}
              onRotateEnd={te}
              onWheel={ne}
            />,
            <div className="hardware-panel__side hardware-panel__side--left">
              {[ie(CONTROLS.POWER, <span className="power-symbol" aria-hidden="true" />), ie(CONTROLS.EQ_ALARM)]}
            </div>,
            <div className="hardware-panel__center-disk" aria-label="圆形播放控制区">
              {[
                // 按真实产品键位排布：圆盘上 = Auracast（三角 logo），圆盘下 = 灯光（太阳 logo）。
                // 方向语义随之固定：Auracast = 上移、灯光 = 下移。
                <div className="hardware-panel__auracast">{ie(CONTROLS.AURACAST)}</div>,
                <div className="hardware-panel__previous">{ie(CONTROLS.PREVIOUS)}</div>,
                <div className="hardware-panel__play">
                  {ie(CONTROLS.PLAY, <img className="hardware-panel__play-mark" src={iconUrl(`button-play-pause`)} alt="" />)}
                </div>,
                <div className="hardware-panel__next">{ie(CONTROLS.NEXT)}</div>,
                <div className="hardware-panel__light">{ie(CONTROLS.LIGHT)}</div>,
              ]}
            </div>,
            <div className="hardware-panel__side hardware-panel__side--right">
              {[ie(CONTROLS.BLUETOOTH), ie(CONTROLS.CENTER_SCREEN)]}
            </div>,
            <ToneKnob
              label="Treble 旋钮"
              tone="treble"
              rotation={(toneValues?.treble ?? 0) * 20}
              onRotateStart={ee}
              onRotateMove={C}
              onRotateEnd={te}
              onWheel={ne}
            />,
          ]}
        </div>
      }
    </section>
  );
}
// 白噪音编辑页的「单字段滚动」：只在当前子项自己的小区域里滚动一次
function RollingValue({ value: e, options: t, active: n, className: r = `` }) {
  if (!n) return <span className={r}>{e}</span>;
  return (
    <span className={`rolling-value ${r}`}>
      <span className="rolling-value-item" key={e}>{e}</span>
    </span>
  );
}
// —— 闹钟画面1（列表）/ 画面2（编辑）共用：标题栏 + 橙色 O 确认键 ——
// 屏幕上的返回圆圈与橙色 O 只是画面示意，真实操作来自物理面板（返回键 / 播放键）。
function AlarmHeader({ confirmIcon: e = `bars` }) {
  return (
    <div className="alarm-head">
      {[
        <span className="alarm-head-back" aria-hidden="true">
          <svg viewBox="0 0 56 56">
            {[
              <circle cx="28" cy="28" r="27" fill="none" stroke="#5f5f5f" strokeWidth="1.6" />,
              <path
                d="M19 25.5h11.5a7.5 7.5 0 0 1 0 15H25"
                fill="none"
                stroke="#fff"
                strokeWidth="3.4"
                strokeLinecap="round"
              />,
              <path
                d="M23.5 19.5 17.5 25.5l6 6"
                fill="none"
                stroke="#fff"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />,
            ]}
          </svg>
        </span>,
        <h1 className="alarm-head-title">闹钟编辑</h1>,
        <span className="alarm-head-confirm" aria-hidden="true">
          <svg viewBox="0 0 64 64">
            {[
              <circle cx="32" cy="32" r="32" fill="#ff8a2b" />,
              <circle cx="32" cy="32" r="17.5" fill="none" stroke="#fff" strokeWidth="3.2" />,
              e === `check` ? (
                <path
                  d="M25 32.6l4.7 4.7 9.3-9.6"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <g fill="#fff">
                  <rect x="26" y="27.2" width="12" height="3.2" rx="1.6" />
                  <rect x="26" y="34" width="12" height="3.2" rx="1.6" />
                </g>
              ),
            ]}
          </svg>
        </span>,
      ]}
    </div>
  );
}
function alarmPad(e) {
  return String(e).padStart(2, `0`);
}
function formatWallClock(d) {
  return `${alarmPad(d.getHours())}:${alarmPad(d.getMinutes())}`;
}
// 画面1/画面2 底部时间：跟随系统真实时钟（每秒刷新，分钟到点自动进位）
function useSystemClock() {
  let [text, setText] = useState(() => formatWallClock(new Date()));
  useEffect(() => {
    let timer = window.setInterval(() => setText(formatWallClock(new Date())), 1e3);
    return () => window.clearInterval(timer);
  }, []);
  return text;
}
// —— 画面1：闹钟列表（固定 3 条，光标灰色底色，上下循环）——
function AlarmListScreen({ alarms: e, cursor: t }) {
  let clock = useSystemClock();
  return (
    <div className="alarm-list-screen" aria-label="闹钟列表">
      <AlarmHeader />
      <div className="alarm-rows">
        {e.map((a, i) => (
          <div
            key={i}
            className={`alarm-row ${i === t ? `is-cursor` : ``} ${a.enabled ? `is-on` : `is-off`}`}
            aria-label={`${a.enabled ? `已开启` : `已关闭`} ${a.hour}:${alarmPad(a.minute)} ${a.repeat}`}
          >
            {[
              <span className="alarm-row-text">
                {[
                  <span className="alarm-row-time">
                    {a.hour}:{alarmPad(a.minute)}
                  </span>,
                  <span className="alarm-row-repeat">{a.repeat}</span>,
                ]}
              </span>,
              <span className={`alarm-switch ${a.enabled ? `is-on` : `is-off`}`} aria-hidden="true">
                <i />
              </span>,
            ]}
          </div>
        ))}
      </div>
      <div className="alarm-clock">{clock}</div>
    </div>
  );
}
// —— 画面2：闹钟编辑（小时 → 分钟 → 重复 → 铃声；铃声环节表冠调该闹钟自己的音量）——
function AlarmEditScreen({ value: e, field: t, volume: n }) {
  let clock = useSystemClock(),
    hourPrev = (e.hour + 23) % 24,
    hourNext = (e.hour + 1) % 24,
    minutePrev = (e.minute + 55) % 60,
    minuteNext = (e.minute + 5) % 60;
  return (
    <div className="alarm-edit-screen" aria-label="闹钟编辑">
      <AlarmHeader confirmIcon="check" />
      <div
        className={`alarm-time-block ${
          t === `repeat` || t === `sound` ? `is-away` : ``
        }`}
      >
        {[
          <div className={`alarm-wheel is-hour ${t === `hour` ? `is-focus` : ``}`}>
            {[
              <span className="alarm-wheel-arrow is-prev">{`◀`}</span>,
              <span className="alarm-wheel-num is-prev">{alarmPad(hourPrev)}</span>,
              <span className="alarm-wheel-num is-cur">
                <span className="alarm-wheel-digits">{alarmPad(e.hour)}</span>
                <em>时</em>
              </span>,
              <span className="alarm-wheel-num is-next">{alarmPad(hourNext)}</span>,
              <span className="alarm-wheel-arrow is-next">{`▶`}</span>,
            ]}
          </div>,
          <div className={`alarm-wheel is-minute ${t === `minute` ? `is-focus` : ``}`}>
            {[
              <span className="alarm-wheel-arrow is-prev">{`◀`}</span>,
              <span className="alarm-wheel-num is-prev">{alarmPad(minutePrev)}</span>,
              <span className="alarm-wheel-num is-cur">
                <span className="alarm-wheel-digits">{alarmPad(e.minute)}</span>
                <em>分</em>
              </span>,
              <span className="alarm-wheel-num is-next">{alarmPad(minuteNext)}</span>,
              <span className="alarm-wheel-arrow is-next">{`▶`}</span>,
            ]}
          </div>,
        ]}
      </div>
      <div className="alarm-card">
        {[
          <div className={`alarm-card-row ${t === `repeat` ? `is-focus` : ``}`}>
            {[
              <span className="alarm-card-label">重复</span>,
              <span className="alarm-card-value">
                {[e.repeat, <i className="alarm-caret" />]}
              </span>,
            ]}
          </div>,
          <div className="alarm-card-divider" />,
          <div className={`alarm-sound-block ${t === `sound` ? `is-focus` : ``}`}>
            {[
              <div className={`alarm-card-row ${t === `sound` ? `is-focus` : ``}`}>
                {[
                  <span className="alarm-card-label">铃声</span>,
                  <span className="alarm-card-value">
                    {[e.sound, <i className="alarm-caret" />]}
                  </span>,
                ]}
              </div>,
              <div className={`alarm-volume ${t === `sound` ? `is-focus` : ``}`}>
                {[
                  <svg
                    className="alarm-volume-icon is-quiet"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    {[
                      <path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" fill="#fff" />,
                      <path
                        d="M15.5 9.5a3.6 3.6 0 0 1 0 5"
                        fill="none"
                        stroke="#fff"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />,
                    ]}
                  </svg>,
                  <span className="alarm-volume-track">
                    <span className="alarm-volume-fill" style={{ width: `${n}%` }} />
                    <span className="alarm-volume-knob" style={{ left: `${n}%` }} />
                  </span>,
                  <svg className="alarm-volume-icon is-loud" viewBox="0 0 24 24" aria-hidden="true">
                    {[
                      <path d="M3 9.5h3.2L11 5.5v13L6.2 14.5H3z" fill="#fff" />,
                      <path
                        d="M14.5 9a4.4 4.4 0 0 1 0 6M17.5 6.4a8 8 0 0 1 0 11.2"
                        fill="none"
                        stroke="#fff"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />,
                    ]}
                  </svg>,
                ]}
              </div>,
            ]}
          </div>,
        ]}
      </div>
      <div className="alarm-clock">{clock}</div>
    </div>
  );
}

var BLUETOOTH_STATUS_COPY = {
  pairing: {
    title: `蓝牙连接中`,
    subtitle: `请打开手机连接蓝牙`,
    icon: iconUrl(`bluetooth`),
  },
  connected: {
    title: `蓝牙连接成功`,
    icon: iconUrl(`bluetooth`),
  },
  off: {
    title: `蓝牙已关闭`,
    icon: iconUrl(`bluetooth`),
  },
  failed: {
    title: `连接失败`,
    icon: iconUrl(`bluetooth_fail`),
  },
};
function BluetoothScreen({ status: e, theme: t = `a` }) {
  let n = BLUETOOTH_STATUS_COPY[e] ?? BLUETOOTH_STATUS_COPY.pairing,
    r = e !== `failed` && e !== `off`;
  return (
    <div
      className={`bluetooth-screen bluetooth-${e}`}
      style={{
        "--bluetooth-background": `url(${backgroundUrl(`${t}_background`)})`,
      }}
    >
      {[
        <div className={r ? `bluetooth-mark with-rings` : `bluetooth-mark`}>
          {<img className="bluetooth-icon" src={n.icon} alt="" />}
        </div>,
        <h1 className="bluetooth-title">{n.title}</h1>,
        n.subtitle && <p className="bluetooth-subtitle">{n.subtitle}</p>,
      ]}
    </div>
  );
}
// 关闭反馈整图（AL-4 闹钟已关闭 / BL-4 蓝牙已关闭 / BL-5 Auracast 功能已关闭）：
// 960 圆形整图铺满屏幕，图片本身已含图标与文案，2s 后由外层定时器自动返回主页。
function ClosedFeedbackScreen({ kind: e }) {
  return (
    <div
      className={`screen-content closed-feedback-screen closed-feedback-${e}`}
      style={{ backgroundImage: `url(${backgroundUrl(`b_${e}-closed`)})` }}
      aria-label={
        e === `alarm` ? `闹钟已关闭` : e === `auracast` ? `Auracast 功能已关闭` : `蓝牙已关闭`
      }
    />
  );
}
var BOOT_VIDEO_URL = `${ASSET_BASE}boot-logo-B0uHSCVV.mp4`,
  preloadImage = (e) =>
    new Promise((t, n) => {
      let r = new Image();
      ((r.decoding = `async`), (r.onload = () => t(e)), (r.onerror = () => n(e)), (r.src = e));
    }),
  preloadAllImages = () => Promise.allSettled(PRELOAD_IMAGES.map((e) => preloadImage(e))),
  VIDEO_ERROR_TIMEOUT = 1e3,
  VIDEO_END_FALLBACK_TIMEOUT = 1e3,
  // 开机「画面 + 灯效」整体压到 4s：视频按 4s 目标做时间缩放播放，4s 未结束也强制收尾
  BOOT_TARGET_DURATION = 4e3,
  BOOT_MIN_DURATION = BOOT_TARGET_DURATION;
function BootLogo({ onComplete: e }) {
  let t = useRef(void 0),
    n = useRef(void 0),
    r = useRef(void 0),
    i = useRef(!1),
    a = useRef(!1),
    o = useRef(!1),
    s = useRef(() => {}),
    c = useRef(e);
  return (
    useEffect(() => {
      c.current = e;
    }, [e]),
    useEffect(() => {
      let e = () => {
        o.current ||
          ((o.current = !0),
          window.clearTimeout(t.current),
          window.clearTimeout(n.current),
          window.clearTimeout(r.current),
          c.current());
      };
      s.current = e;
      let l = () => {
        if (!(!i.current || o.current)) {
          if (a.current) {
            e();
            return;
          }
          (window.clearTimeout(n.current), (n.current = window.setTimeout(e, VIDEO_END_FALLBACK_TIMEOUT)));
        }
      };
      return (
        preloadAllImages().then(() => {
          ((a.current = !0), l());
        }),
        (r.current = window.setTimeout(e, BOOT_MIN_DURATION)),
        () => {
          (window.clearTimeout(t.current), window.clearTimeout(n.current), window.clearTimeout(r.current));
        }
      );
    }, []),
    (
      <div className="screen-content boot-logo-screen">
        {
          <video
            className="boot-logo-frame"
            src={BOOT_VIDEO_URL}
            autoPlay={!0}
            muted={!0}
            playsInline={!0}
            preload="auto"
            onLoadedMetadata={(e) => {
              // 视频（约 4.96s）按 4s 目标加速播完，保证「画面 + 灯效」整体 4s
              let v = e.currentTarget;
              v.playbackRate = v.duration > 0 ? Math.max(1, v.duration / (BOOT_TARGET_DURATION / 1e3)) : 1;
            }}
            onEnded={() => {
              if (((i.current = !0), a.current)) {
                s.current();
                return;
              }
              (window.clearTimeout(n.current),
                (n.current = window.setTimeout(() => s.current(), VIDEO_END_FALLBACK_TIMEOUT)));
            }}
            onError={() => {
              (window.clearTimeout(t.current),
                (t.current = window.setTimeout(() => s.current(), VIDEO_ERROR_TIMEOUT)));
            }}
          />
        }
      </div>
    )
  );
}
var INPUT_SOURCE_META = {
  bluetooth: {
    icon: iconUrl(`bluetooth`),
    label: `蓝牙输入`,
  },
  aux: {
    badge: `AUX`,
    label: `AUX 输入`,
  },
  usb: {
    badge: `USB`,
    label: `USB 输入`,
  },
};
function HomeWatchScreen({
  alarmEnabled: e,
  inputSource: r,
  inputSourceSelected: i,
  isBluetoothConnected: a,
  twsEnabled: o,
  auracastTxEnabled: s,
  auracastRxEnabled: c,
  screenTheme: l = `b`,
  isPlaying: p = !1,
  // 是否处于播歌会话（含暂停）；决定 HM-1-S2 歌曲字段是否出现，暂停仍显示。
  trackActive: ta = !1,
  trackTitle: k = `Basket Case`,
}) {
  let u = INPUT_SOURCE_META[r] ?? INPUT_SOURCE_META.bluetooth,
    f = !!((r === `bluetooth` && a) || (r === `aux` && i));
  return (
    <div
      className={`home-watch-face theme-${l}`}
      style={{
        backgroundImage: backgroundUrl(`${l}_background`),
        backgroundSize: `cover`,
        backgroundPosition: `center`,
        backgroundRepeat: `no-repeat`,
        "--home-background": `url(${backgroundUrl(`${l}_background`)})`,
      }}
      aria-label="主页"
    >
      <img
        className="screen-background-layer home-background-layer"
        src={backgroundUrl(`${l}_background`)}
        alt=""
        aria-hidden="true"
      />
      {[
        <div className="home-topline">
          {[
            <span className="home-date">周五 · 5月22日</span>,
            <div className="home-device-status" aria-label="设备状态">
              {[
                // 已设置闹钟 → 右上角只放一个小闹钟图标（HM-1-S1），不再显示具体时间；
                // 没有任何已开启的闹钟则整个图标不出现。
                e && <img className="home-alarm-icon" src={iconUrl(`alarm`)} alt="已设置闹钟" />,
                // Auracast 与 TWS 两个小标互斥，同一时刻只出现一个：
                // 点按建组（Tx）或长按2s加组（Rx）成功 → Auracast 三角标；
                // 双击配对（TWS）成功 → TWS 耳机标。TWS 存在时优先显示 TWS 标。
                !o &&
                  (s || c) && (
                    <img
                      className="home-auracast-status-icon"
                      src={iconUrl(`auracast`)}
                      alt="Auracast 已开启"
                    />
                  ),
                o && <img className="home-tws-status-icon" src={iconUrl(`tws`)} alt="TWS 已开启" />,
                // 音源标识只占一个位置，且只显示「当前音源」这一种（AUX / 蓝牙 / USB 三选一）：
                // 当前音源为蓝牙 → 蓝牙标；为 AUX → AUX 徽章；未连接的当前音源 → 不显示。
                // 不再出现「蓝牙连接小标 + AUX 徽章」并列两个音源标识的情况。
                f &&
                  (r === `bluetooth` ? (
                    <img src={iconUrl(`bluetooth`)} alt="蓝牙已连接" />
                  ) : u.icon ? (
                    <img src={u.icon} alt={u.label} />
                  ) : (
                    <span className="home-source-badge" aria-label={u.label}>
                      {u.badge}
                    </span>
                  )),
                <img src={iconUrl(`battery`)} alt="电池" />,
              ]}
            </div>,
          ]}
        </div>,
        <div className="home-time" aria-label="当前时间 10:30">
          {<span className="home-time-value">10:30</span>}
        </div>,
        // 播歌时同一位置显示正在播放的歌曲（暂停时仍显示，只是不滚动）。
        // 闹钟只占右上角小图标，这里不再出现闹钟文字。
        ta && (
          <div className="home-alarm-status home-playing-status" aria-label="正在播放">
            {[
              <MusicNote />,
              // HM-1-S2：底部歌曲信息水平轮动；暂停（!p）时定格不滚动。
              <span className="home-playing-marquee">
                <span className={`home-playing-track ${p ? `` : `is-paused`}`}>
                  {[<span>{k}</span>, <span>{k}</span>]}
                </span>
              </span>,
            ]}
          </div>
        ),
        p && <MusicDots activeIndex={1} />,
      ]}
    </div>
  );
}
var ye = [
  {
    id: `bluetooth`,
    label: `蓝牙`,
  },
  {
    id: `aux`,
    label: `AUX`,
  },
  {
    id: `usb`,
    label: `USB`,
  },
];
function padTime(e, t) {
  return e === `bluetooth` ? (t ? `已连接` : `未连接`) : e === `aux` ? `已连接` : `未连接`;
}
function InputSourceScreen({
  selectedSource: e,
  isBluetoothConnected: t,
  isAuxConnected: n = !1,
  isUsbConnected: r = !1,
}) {
  // BL-5 新图当底图：图内的选项文字与画死的高亮条已抹除，
  // 由 DOM 重画三项文字 + 跟随光标移动的 .selected 渐变高亮条（活的）。
  // 未连接的音源灰显，且不会被光标/旋钮选中。
  let connected = {
    bluetooth: !!t,
    aux: !!n,
    usb: !!r,
  };
  return (
    <div
      className="input-source-overlay-screen"
      style={{ backgroundImage: `url(${backgroundUrl(`b_input-source`)})` }}
      aria-label="输入源切换"
    >
      <div className="input-source-options">
        {ye.map((o) => {
          let disabled = !connected[o.id];
          return (
            <div
              key={o.id}
              className={`input-source-option ${o.id === e && !disabled ? `selected` : ``} ${
                disabled ? `is-disabled` : ``
              }`}
              aria-disabled={disabled}
            >
              {[o.label, `（`, connected[o.id] ? `已连接` : `未连接`, `）`]}
            </div>
          );
        })}
      </div>
    </div>
  );
}
var MODE_MENU_LABELS = [`音乐模式`, `影院模式`, `音乐厅模式`, `派对模式`, `夜间模式`, `白噪音编辑`],
  Ce = [
    {
      left: 94,
      top: 349,
    },
    {
      left: 153,
      top: 409,
    },
    {
      left: 240,
      top: 426,
    },
    {
      left: 327,
      top: 409,
    },
    {
      left: 386,
      top: 349,
    },
  ],
  we = [
    `M47 354 C59 379 77 399 103 414`,
    `M112 421 C133 437 157 448 184 454`,
    `M198 459 C225 464 255 464 282 459`,
    `M296 454 C323 448 347 437 368 421`,
    `M377 414 C403 399 421 379 433 354`,
  ];
function ModeScreen({ modeItems: e, modeIndex: t, variant: n = `summary`, menuIndex: r = 0 }) {
  if (n === `menu`)
    return (
      <div className="mode-menu-screen">
        {[
          <div className="mode-menu-topline">
            {[<img src={iconUrl(`button-eq-n-alarm`)} alt="" />, <span>模式菜单</span>]}
          </div>,
          <div className="mode-menu-list" aria-label="模式菜单">
            {MODE_MENU_LABELS.map((e, t) => (
              <div className={`mode-menu-option ${t === r ? `selected` : ``}`}>{e}</div>
            ))}
          </div>,
          <div className="mode-menu-divider" />,
          <p className="mode-menu-help">请旋转调整 按播放确认</p>,
        ]}
      </div>
    );
  if (n === `overlay`) {
    let n = e[t] ?? e[0],
      r = `${n.label}模式`;
    return (
      <div className="mode-overlay-screen" aria-label="模式切换">
        {[
          <div className="mode-overlay-center">
            {[
              <img className={`mode-overlay-center-icon mode-${n.id}`} src={n.icon} alt="" />,
              <div className="mode-overlay-line" />,
              <h1>{r}</h1>,
            ]}
          </div>,
          <svg className="mode-overlay-arc" viewBox="0 0 480 480" aria-hidden="true">
            {we.map((e, n) => (
              <path className={n === t ? `active` : ``} d={e} />
            ))}
          </svg>,
          e.map((e, n) => {
            let r = Ce[n] ?? Ce[0];
            return (
              <img
                className={`mode-overlay-icon mode-${e.id} ${n === t ? `active` : ``}`}
                src={e.icon}
                alt=""
                style={{
                  left: `${r.left}px`,
                  top: `${r.top}px`,
                }}
              />
            );
          }),
        ]}
      </div>
    );
  }
  return (
    <div className="screen-content">
      {[
        <img className="screen-icon" src={iconUrl(`button-eq-n-alarm`)} alt="" />,
        <h1 className="screen-title">模式</h1>,
        <p className="screen-subtitle">选择当前音箱声场。</p>,
        <div className="menu-list" aria-label="模式菜单">
          {e.map((e, n) => (
            <div className={`menu-item ${n === t ? `active` : ``}`}>
              {[
                <img src={e.icon} alt="" />,
                <span>{e.label}</span>,
                <span className="menu-value">{e.value}</span>,
              ]}
            </div>
          ))}
        </div>,
      ]}
    </div>
  );
}
// 早期版本的其余三种播歌画面（专辑页 / 模拟时钟页 / VU 能量指针页）已整体删除。
// 播歌时只保留两态：HM-2 歌词（播歌默认主页）与 HM-1-S2（主页 1 的播歌映射）。
var TRACK_DURATION_SEC = 90,
  INITIAL_PROGRESS_SEC = 0,
  // 曲库模拟两首：第一首 Basket Case（默认，不变）；第二首《渡口》（中文，歌词示意一段）。
  // 两首统一 90s，切歌进度归零并从 0 开始播。
  TRACKS = [
    {
      id: `basket`,
      title: `Basket Case`,
      lyrics: [
        `About nothing and everything`,
        `I am one of those fools
everyday yeah`,
        `Neurotic to the bone, no
doubt about it`,
      ],
    },
    {
      id: `dukou`,
      title: `蔡琴·渡口（The Ferry）`,
      lyrics: [
        `让我与你握别`,
        `再轻轻抽出我的手`,
        `直到思念从此生根`,
        `华年从此停顿`,
        `热泪在心中汇成河流`,
        `热泪在心中汇成河流`,
      ],
    },
  ];
function formatClockTime(e) {
  let t = Math.floor(e / 60),
    n = e % 60;
  return `${t}:${String(n).padStart(2, `0`)}`;
}
function MusicProgress({ isPlaying: e = !0, progressSec: t = INITIAL_PROGRESS_SEC }) {
  return (
    <div className="music-progress-row">
      {[
        <span>{formatClockTime(t)}</span>,
        <div
          className="music-progress"
          style={{
            "--music-progress": `${(t / TRACK_DURATION_SEC) * 100}%`,
          }}
        >
          {<span />}
        </div>,
        <span>{formatClockTime(TRACK_DURATION_SEC)}</span>,
      ]}
    </div>
  );
}
function MusicDots({ activeIndex: e }) {
  // 播歌只保留两态：0 = HM-2 歌词（默认主页）、1 = HM-1-S2（主页 1 播歌映射）
  return (
    <div className="music-dots" aria-label={`播放界面 ${e + 1} / 2`}>
      {[0, 1].map((t) => (
        <span className={t === e ? `active` : ``} />
      ))}
    </div>
  );
}
function MusicNote({ className: e = `` }) {
  return (
    <span className={`music-note ${e}`} aria-hidden="true">
      ♪
    </span>
  );
}
function musicBackgroundStyle(e, t) {
  let image = backgroundUrl(`${e}_${t}`);
  return {
    backgroundImage: image,
    backgroundSize: `cover`,
    backgroundPosition: `center`,
    backgroundRepeat: `no-repeat`,
    "--music-background": `url(${image})`,
  };
}
function MusicLyricsScreen({ isPlaying: e, theme: t, trackIndex: r = 0, progressSec: a = 0 }) {
  let track = TRACKS[r] ?? TRACKS[0],
    lines = track.lyrics,
    [n, s] = useState(2);
  useEffect(() => {
    if (!e) return;
    let t = window.setInterval(() => {
      s((e) => (e + 1) % lines.length);
    }, 2200);
    return () => window.clearInterval(t);
  }, [e, lines.length]);
  let i = [2, 1, 0].map((e) => lines[(n - e + lines.length) % lines.length]);
  return (
    <div
      className={`music-screen music-lyrics-screen theme-${t}`}
      style={musicBackgroundStyle(t, `music-lyrics`)}
    >
      <img
        className="screen-background-layer music-background-layer"
        src={backgroundUrl(`${t}_music-lyrics`)}
        alt=""
        aria-hidden="true"
      />
      {[
        <div className="music-lyrics-title">{[<MusicNote />, <span>{track.title}</span>]}</div>,
        <div className="music-lyrics-stack">
          {i.map((e, t) => (
            <p
              className={t === i.length - 1 ? `active` : ``}
              style={{
                "--lyric-row": t,
              }}
            >
              {t === i.length - 1
                ? e
                    .split(
                      `
`,
                    )
                    .map((e) => <span>{e}</span>)
                : e.replace(
                    `
`,
                    ` `,
                  )}
            </p>
          ))}
        </div>,
        <MusicProgress isPlaying={e} progressSec={a} />,
        <MusicDots activeIndex={0} />,
      ]}
    </div>
  );
}
function MusicScreenSwitcher({
  isPlaying: t = !0,
  theme: n = `b`,
  trackIndex: r = 0,
  progressSec: a = 0,
}) {
  // HM-2 歌词页严格定义为播歌默认主页；专辑/数字时钟/VU 等其余画面已删除。
  // 切歌时用 key 重建整页 → 歌词归零并触发淡入切歌效果；进度由全局 state 单独归零。
  return (
    <MusicLyricsScreen
      isPlaying={t}
      theme={n}
      trackIndex={r}
      progressSec={a}
      key={`track-${r}`}
    />
  );
}
function StandbyScreen({ screenOff: t = !1 }) {
  // 关机 / 首次打开：直接全黑屏，不再停留关机 logo（需求 1128）。
  return t ? (
    <div className="screen-content screen-off" aria-label="息屏" />
  ) : (
    <div className="screen-content off-screen">
      {[<h1 className="screen-title">待机</h1>, <p className="screen-subtitle">按下电源键唤醒音箱</p>]}
    </div>
  );
}
function WhiteNoiseMark() {
  return (
    <span className="white-noise-mark" aria-hidden="true">
      {[<span />, <span />, <span />, <span />, <span />]}
    </span>
  );
}
function WhiteNoiseScreen({
  durationHour: e,
  durationMinute: t,
  brightness: n,
  sound: r,
  mode: i = `setting`,
  remainingSeconds: a = 0,
  selectedField: o = `durationMinute`,
  theme: s = `a`,
}) {
  let c = i === `setting`,
    // 播放页按新版画面用 h:mm:ss（如 1:29:58）显示剩余时间
    d = c
      ? `${String(e).padStart(2, `0`)}:${String(t).padStart(2, `0`)}`
      : `${Math.floor(a / 3600)}:${String(Math.floor(a / 60) % 60).padStart(2, `0`)}:${String(a % 60).padStart(2, `0`)}`;
  if (!c) {
    let e = (e) => {
        let t = (e * Math.PI) / 180;
        return {
          x: 240 + 153 * Math.sin(t),
          y: 269 - 153 * Math.cos(t),
        };
      },
      t = e(235),
      n = e(125);
    return (
      <div
        className="white-noise-screen white-noise-play-screen"
        style={{
          backgroundImage: `url(${backgroundUrl(`${s}_background`)})`,
        }}
      >
        {[
          <div className="white-noise-topline">
            {[
              <img className="white-noise-title-icon" src={iconUrl(`button-white-noise`)} alt="" />,
              <span>白噪音模式</span>,
            ]}
          </div>,
          <svg className="white-noise-count-ring" viewBox="0 0 480 480" aria-hidden="true">
            {<path className="white-noise-ring-track" d={`M ${t.x} ${t.y} A 153 153 0 1 1 ${n.x} ${n.y}`} />}
          </svg>,
          <span className="white-noise-orbit-dot" aria-hidden="true" />,
          <p className="white-noise-label">剩余时间</p>,
          <div className="white-noise-play-time">{d}</div>,
          <div className="white-noise-play-sound">{r}</div>,
          <div className="white-noise-divider" />,
          <p className="white-noise-help">返回可退出播放</p>,
        ]}
      </div>
    );
  }
  return (
    <div
      className="white-noise-screen white-noise-setting-screen"
      style={{
        backgroundImage: `url(${backgroundUrl(`${s}_background`)})`,
      }}
    >
      {[
        <div className="white-noise-topline">{[<WhiteNoiseMark />, <span>白噪音编辑</span>]}</div>,
        <div className="white-noise-setting-time">
          {[
            <span className={o === `durationHour` ? `selected` : ``}>{String(e).padStart(2, `0`)}</span>,
            <span>:</span>,
            <span className={o === `durationMinute` ? `selected` : ``}>{String(t).padStart(2, `0`)}</span>,
            // 单位只跟随当前光标显示：小时=hr、分钟=min；光标在声音等其它字段时两项都不显示。
            o === `durationHour` && <span className="white-noise-unit">hr</span>,
            o === `durationMinute` && <span className="white-noise-unit">min</span>,
          ]}
        </div>,
        <div className="white-noise-options">
          {[
            <div className="white-noise-option-row is-locked">
              {[<span>亮度</span>, <span>默认低亮</span>]}
            </div>,
            <div className="white-noise-option-row">
              {[
                <span>声音</span>,
                <RollingValue
                  value={r}
                  options={WHITE_NOISE_SOUNDS}
                  active={c && o === `sound`}
                  className={o === `sound` && c ? `selected` : ``}
                />,
              ]}
            </div>,
          ]}
        </div>,
        <p className="white-noise-help">长按播放键开启</p>,
      ]}
    </div>
  );
}
var AURACAST_META = {
    off: {
      title: `Auracast 已关闭`,
      subtitle: `广播音频待机`,
      tone: `#7f8a94`,
      glyph: `OFF`,
      rings: 1,
    },
    tx: {
      title: `创建音响组`,
      subtitle: `等待附近音响加入`,
      tone: `#f6ba53`,
      glyph: `TX`,
      rings: 3,
    },
    rx: {
      title: `Auracast 接收中`,
      subtitle: `已加入附近广播`,
      tone: `#72d6ff`,
      glyph: `RX`,
      rings: 2,
    },
    "rx-search": {
      title: `搜索中`,
      subtitle: `正在搜索附近的音响组`,
      tone: `#72d6ff`,
      glyph: `RX`,
      rings: 2,
    },
    "rx-list": {
      title: `音响组列表`,
      subtitle: `请旋转调整 按播放确认`,
      tone: `#72d6ff`,
      glyph: `RX`,
      rings: 2,
    },
    "rx-joined": {
      title: `已加入HighPick音响组`,
      subtitle: `可短按重新搜索 长按关闭连接`,
      tone: `#72d6ff`,
      glyph: `RX`,
      rings: 2,
    },
    tws: {
      title: `TWS 立体声`,
      subtitle: `左右声道同步连接`,
      tone: `#b8f27a`,
      glyph: `TWS`,
      rings: 2,
    },
    "tws-pairing": {
      title: `立体声配对中`,
      subtitle: `请在另一台音响上开启
立体声配对`,
      tone: `#b8f27a`,
      glyph: `TWS`,
      rings: 2,
    },
    "tws-connected": {
      title: `配对成功`,
      subtitle: ``,
      tone: `#b8f27a`,
      glyph: `TWS`,
      rings: 2,
    },
  },
  We = {
    width: `100%`,
    height: `100%`,
    display: `grid`,
    placeItems: `center`,
    padding: 46,
    textAlign: `center`,
    background: `radial-gradient(circle at 50% 36%, rgba(255,255,255,0.1), transparent 34%), linear-gradient(180deg, #080b0d 0%, #000 100%)`,
  },
  Ge = {
    display: `grid`,
    justifyItems: `center`,
    gap: 18,
  },
  Ke = {
    margin: `0 0 10px`,
    fontSize: 35,
    lineHeight: 1.1,
    color: `#f5f7fb`,
  },
  qe = {
    margin: 0,
    color: `rgba(245,247,251,0.72)`,
    fontSize: 20,
    lineHeight: 1.35,
  };
function AuracastRings({ count: e, tone: t }) {
  return (
    <svg width="236" height="166" viewBox="0 0 236 166" aria-hidden="true">
      {[
        [0, 1, 2].map((n) => (
          <path
            d={`M ${58 - n * 19} ${112 - n * 18} C ${82 - n * 10} ${55 - n * 17}, ${154 + n * 10} ${55 - n * 17}, ${178 + n * 19} ${112 - n * 18}`}
            fill="none"
            stroke={t}
            strokeLinecap="round"
            strokeOpacity={n < e ? 0.82 - n * 0.18 : 0.16}
            strokeWidth={n < e ? 11 - n * 2 : 5}
          />
        )),
        <circle cx="118" cy="112" r="35" fill={t} opacity="0.32" />,
        <circle cx="118" cy="112" r="24" fill={t} opacity="0.46" />,
        <circle cx="118" cy="112" r="13" fill="#f5f7fb" opacity="0.92" />,
      ]}
    </svg>
  );
}
function AuracastScreen({ mode: e, status: t, rxGroups: n = [], selectedRxIndex: r = 0, joinedGroup: G = `HighPick Audio`, theme: i = `a` }) {
  let a = t ?? e ?? `off`,
    o = AURACAST_META[a] ? a : `off`,
    s = AURACAST_META[o];
  // 新素材：TWS-1 / TWS-2 / RX-1 / RX-3 整图铺满屏幕（图内已含标题、图标与提示语）
  // Rx-3：标题与副标题在图里已抹净，统一由 DOM 重画 ——
  //   标题「已加入{组名}音响组」（组名中间不带引号，随所选子项变化）
  //   副标题「可返回 重新选组加入」（对应返回键回 Rx-2 重选的交互）
  let rxJoined = o === `rx-joined`,
    photo = {
      "tws-pairing": `b_tws-pairing`,
      "tws-connected": `b_tws-connected`,
      "rx-search": `b_rx-search`,
      "rx-joined": `b_rx-joined-clean`,
    }[o];
  if (photo)
    return (
      <div
        className="bluetooth-screen auracast-photo-screen"
        style={{ backgroundImage: `url(${backgroundUrl(photo)})` }}
        aria-label={rxJoined ? `已加入${G}音响组` : s.title}
      >
        {rxJoined && (
          <div className="auracast-rx-joined-dynamic">
            <h1 className="auracast-rx-joined-dynamic-title">{`已加入${G}音响组`}</h1>
            <p className="auracast-rx-joined-dynamic-subtitle">{`可返回 重新选组加入`}</p>
          </div>
        )}
      </div>
    );
  // RX-2 音响组列表：图内选项文字与画死的高亮条已抹除，
  // DOM 重画四项文字 + 跟随光标移动的 .selected 动态高亮条（活的）。
  if (o === `rx-list`) {
    let groups = n.length > 0 ? n : [`HighPick Audio`];
    return (
      <div
        className="bluetooth-screen auracast-rx-list-state"
        style={{ backgroundImage: `url(${backgroundUrl(`b_rx-list`)})` }}
        aria-label={s.title}
      >
        <div className="auracast-rx-list-options">
          {groups.map((g, k) => (
            <div key={g} className={`auracast-rx-list-option ${k === r ? `selected` : ``}`}>
              {g}
            </div>
          ))}
        </div>
      </div>
    );
  }
  let c = {
    "--auracast-background": `url(${backgroundUrl(`${i}_background`)})`,
  };
  if (o === `tx`)
    return (
      <div className="bluetooth-screen bluetooth-pairing auracast-tx-state" style={c} aria-label={s.title}>
        {[
          <div className="auracast-tx-mode-label">{s.glyph}</div>,
          <div className="bluetooth-mark with-rings">
            {<img className="bluetooth-icon auracast-tx-icon" src={iconUrl(`auracast-tx`)} alt="" />}
          </div>,
          <h1 className="bluetooth-title">{s.title}</h1>,
          <p className="bluetooth-subtitle">{s.subtitle}</p>,
        ]}
      </div>
    );
  if (o === `tws-pairing` || o === `tws-connected`) {
    let e = s.subtitle
      ? s.subtitle.split(`
`)
      : [];
    return (
      <div
        className={`bluetooth-screen ${o === `tws-pairing` ? `bluetooth-pairing` : `bluetooth-connected`} auracast-tws-state`}
        style={c}
        aria-label={s.title}
      >
        {[
          <div className="auracast-tws-mode-label">{s.glyph}</div>,
          <div className="bluetooth-mark with-rings">
            {<img className="bluetooth-icon auracast-tws-icon" src={iconUrl(`tws`)} alt="" />}
          </div>,
          <h1 className="bluetooth-title">{s.title}</h1>,
          e.length > 0 && (
            <p className="bluetooth-subtitle">
              {e.map((e, t) => (
                <span>{[t > 0 && <br />, e]}</span>
              ))}
            </p>
          ),
        ]}
      </div>
    );
  }
  if (o === `rx-search`)
    return (
      <div className="bluetooth-screen bluetooth-pairing auracast-rx-state" style={c} aria-label={s.title}>
        {[
          <div className="auracast-rx-mode-label">{s.glyph}</div>,
          <div className="bluetooth-mark with-rings">
            {
              <img
                className="bluetooth-icon auracast-rx-search-icon"
                src={iconUrl(`auracast-search`)}
                alt=""
              />
            }
          </div>,
          <h1 className="bluetooth-title">{s.title}</h1>,
          <p className="bluetooth-subtitle">{s.subtitle}</p>,
        ]}
      </div>
    );
  if (o === `rx-list`) {
    let e = n.length > 0 ? n : [`HighPick Audio`];
    return (
      <div className="bluetooth-screen auracast-rx-list-state" style={c} aria-label={s.title}>
        {[
          <div className="auracast-rx-mode-label">{s.glyph}</div>,
          <div className="auracast-rx-list-title">
            {[<img src={iconUrl(`auracast`)} alt="" />, <span>{s.title}</span>]}
          </div>,
          <div className="auracast-rx-list-options">
            {e.map((e, t) => (
              <div className={`auracast-rx-list-option ${t === r ? `selected` : ``}`}>{e}</div>
            ))}
          </div>,
          <div className="auracast-rx-list-divider" />,
          <p className="auracast-rx-list-help">{s.subtitle}</p>,
        ]}
      </div>
    );
  }
  if (o === `rx-joined`)
    return (
      <div className="bluetooth-screen auracast-rx-joined-state" style={c} aria-label={s.title}>
        {[
          <div className="auracast-rx-mode-label">{s.glyph}</div>,
          <img className="auracast-rx-join-icon" src={iconUrl(`auracast-join`)} alt="" />,
          <h1 className="auracast-rx-joined-title">{s.title}</h1>,
          <p className="auracast-rx-joined-subtitle">{s.subtitle}</p>,
        ]}
      </div>
    );
  let l = {
      width: 250,
      height: 190,
      display: `grid`,
      placeItems: `center`,
      borderRadius: `50%`,
      boxShadow: `0 0 42px ${s.tone}30`,
    },
    u = {
      minWidth: 74,
      padding: `6px 14px`,
      borderRadius: 999,
      border: `1px solid ${s.tone}66`,
      color: s.tone,
      fontSize: 18,
      fontWeight: 800,
      lineHeight: 1,
      letterSpacing: 0,
    };
  return (
    <div className={`screen-content auracast-screen auracast-${o}`} style={We} aria-label={s.title}>
      {
        <div style={Ge}>
          {[
            <div style={l}>{<AuracastRings count={s.rings} tone={s.tone} />}</div>,
            <div style={u}>{s.glyph}</div>,
            <div>
              {[
                <h1 className="screen-title" style={Ke}>
                  {s.title}
                </h1>,
                <p className="screen-subtitle" style={qe}>
                  {s.subtitle}
                </p>,
              ]}
            </div>,
          ]}
        </div>
      }
    </div>
  );
}
var INPUT_SOURCES_2 = [`bluetooth`, `aux`, `usb`],
  Ze = [`music`, `movie`, `concert`, `party`, `night`],
  Qe = [`music`, `movie`, `party`, `ambient`],
  $e = [`off`, `tx`, `rx`, `tws`],
  PAGES = {
    OFF: `off`,
    BOOT: `boot`,
    HOME: `home`,
    MUSIC: `music`,
    BLUETOOTH: `bluetooth`,
    MODE: `mode`,
    MODE_MENU: `mode-menu`,
    MODE_OVERLAY: `mode-overlay`,
    ALARM: `alarm`,
    WHITE_NOISE: `white-noise`,
    AURACAST: `auracast`,
    AURACAST_LIST: `auracast-list`,
    AURACAST_SETTINGS: `auracast-settings`,
    LIGHT: `light`,
    SETTINGS: `settings`,
  },
  et = [PAGES.MUSIC];
var LIGHT_MODE = {
  LIGHT: `light`,
  DARK: `dark`,
};
var ACTIONS = {
  POWER_ON: `POWER_ON`,
  POWER_OFF: `POWER_OFF`,
  BOOT_COMPLETE: `BOOT_COMPLETE`,
  SET_PAGE: `SET_PAGE`,
  TOGGLE_DISPLAY_DIMMED: `TOGGLE_DISPLAY_DIMMED`,
  CYCLE_INPUT_SOURCE: `CYCLE_INPUT_SOURCE`,
  SET_BLUETOOTH_ENABLED: `SET_BLUETOOTH_ENABLED`,
  SET_BLUETOOTH_TRANSIENT_STATUS: `SET_BLUETOOTH_TRANSIENT_STATUS`,
  CYCLE_LIGHT_MODE: `CYCLE_LIGHT_MODE`,
  SET_LIGHT_ENABLED: `SET_LIGHT_ENABLED`,
  CHANGE_LIGHT_BRIGHTNESS: `CHANGE_LIGHT_BRIGHTNESS`,
  SET_LIGHT_ADJUST_WINDOW: `SET_LIGHT_ADJUST_WINDOW`,
  TOGGLE_PLAY: `TOGGLE_PLAY`,
  SET_PLAYING: `SET_PLAYING`,
  CHANGE_VOLUME: `CHANGE_VOLUME`,
  SHOW_OVERLAY: `SHOW_OVERLAY`,
  HIDE_OVERLAY: `HIDE_OVERLAY`,
  CYCLE_MUSIC_VIEW: `CYCLE_MUSIC_VIEW`,
  CONFIRM: `CONFIRM`,
};
Object.values(LIGHT_MODE);
var getPage = (e) => e?.nav?.page ?? e?.nav?.screen ?? e?.screen ?? PAGES.OFF,
  getWhiteNoiseMode = (e) => e?.device?.whiteNoise?.mode ?? e?.whiteNoiseMode,
  getAlarmMode = (e) => e?.device?.alarm?.mode ?? e?.alarmMode,
  isMenuPage = (e) => {
    let t = getPage(e);
    return (
      t === PAGES.MODE_MENU ||
      t === PAGES.MODE_OVERLAY ||
      (t === PAGES.ALARM && getAlarmMode(e) === `setting`) ||
      (t === PAGES.WHITE_NOISE && getWhiteNoiseMode(e) === `setting`) ||
      t === PAGES.AURACAST ||
      t === PAGES.AURACAST_LIST ||
      t === PAGES.AURACAST_SETTINGS ||
      t === PAGES.LIGHT ||
      t === PAGES.SETTINGS
    );
  };
function isMusicPage(e) {
  let t = getPage(e);
  return et.includes(t) || (t === PAGES.WHITE_NOISE && getWhiteNoiseMode(e) === `play`);
}
function isMenuActive(e) {
  return isMenuPage(e);
}
var ct = (e) => e?.nav?.page ?? e?.screen ?? PAGES.OFF,
  lt = (e) => e?.device?.powered ?? e?.powered ?? !1;
function gestureToAction(e, t = {}) {
  let { control: n, gesture: r } = t;
  return n === CONTROLS.POWER && r === GESTURES.SHORT
    ? !lt(e) || ct(e) === PAGES.OFF
      ? {
          type: ACTIONS.POWER_ON,
        }
      : {
          type: ACTIONS.TOGGLE_DISPLAY_DIMMED,
        }
    : n === CONTROLS.POWER && r === GESTURES.LONG
      ? {
          type: ACTIONS.POWER_OFF,
        }
      : !lt(e) || ct(e) === PAGES.BOOT
        ? null
        : n === CONTROLS.BLUETOOTH && r === GESTURES.DOUBLE
          ? {
              type: ACTIONS.CYCLE_INPUT_SOURCE,
            }
          : n === CONTROLS.CENTER_SCREEN && r === GESTURES.SHORT
            ? isMenuActive(e)
              ? {
                  type: ACTIONS.CONFIRM,
                }
              : isMusicPage(e)
                ? {
                    type: ACTIONS.CYCLE_MUSIC_VIEW,
                  }
                : null
            : n === CONTROLS.CENTER_SCREEN && r === GESTURES.DOUBLE
              ? null
              : n === CONTROLS.CENTER_SCREEN && r === GESTURES.LONG
                ? {
                    type: ACTIONS.SET_PAGE,
                    page: PAGES.HOME,
                  }
                : n === CONTROLS.PLAY && r === GESTURES.SHORT
                  ? isMenuActive(e)
                    ? {
                        type: ACTIONS.CONFIRM,
                      }
                    : {
                        type: ACTIONS.TOGGLE_PLAY,
                      }
                  : null;
}
var HOME_CARDS = [
    {
      id: `music`,
      label: `音乐`,
      value: `待播放`,
      icon: iconUrl(`eq-music`),
      screen: `music`,
    },
    {
      id: `bluetooth`,
      label: `蓝牙`,
      value: `已配对`,
      icon: iconUrl(`bluetooth`),
      screen: `bluetooth`,
    },
    {
      id: `mode`,
      label: `模式`,
      value: `音乐`,
      icon: iconUrl(`button-eq-n-alarm`),
      screen: `mode`,
    },
    {
      id: `alarm`,
      label: `闹钟`,
      value: `07:30`,
      icon: iconUrl(`alarm`),
      screen: `alarm`,
    },
  ],
  EQ_MODES = [
    {
      id: `music`,
      label: `音乐`,
      value: `均衡`,
      icon: iconUrl(`eq-music`),
    },
    {
      id: `movie`,
      label: `影院`,
      value: `宽声场`,
      icon: iconUrl(`eq-movie`),
    },
    {
      id: `concert`,
      label: `音乐厅`,
      value: `现场`,
      icon: iconUrl(`eq-concert`),
    },
    {
      id: `party`,
      label: `派对`,
      value: `增强`,
      icon: iconUrl(`eq-party`),
    },
    {
      id: `night`,
      label: `夜间`,
      value: `轻柔`,
      icon: iconUrl(`eq-night`),
    },
  ],
  // 画面2 编辑顺序：小时 → 分钟 → 重复 → 铃声（铃声环节表冠调音量）
  ALARM_FIELDS = [`hour`, `minute`, `repeat`, `sound`],
  ALARM_SETTING_TIMEOUT = 6e4,
  REPEAT_OPTIONS = [`工作日`, `每天`, `周末`, `单次`],
  ALARM_SOUNDS = [`山间鸟鸣`, `海浪`, `晨钟`, `白噪声`],
  // 新版逻辑：亮度固定「默认低亮」且灰色不可调，光标只在时长/声音之间轮动
  // 环形菜单「遥控器式就近移动」：沿用 1-2-3-6-9 的位置语义，1/2 为顶层同层，9 为底层
  WHITE_NOISE_FIELDS = [`durationHour`, `durationMinute`, `sound`],
  WHITE_NOISE_FIELD_POSITIONS = { durationHour: 1, durationMinute: 2, sound: 9 },
  BRIGHTNESS_OPTIONS = [`默认`, `低亮`],
  WHITE_NOISE_SOUNDS = [`林间微风`, `雨声`, `海浪`, `溪流`],
  INPUT_SOURCES = [`bluetooth`, `aux`, `usb`],
  EQ_PRESETS = [`music`, `movie`, `concert`, `party`, `ambient`],
  LIGHT_LEVELS = EQ_PRESETS,
  AURACAST_MODES = [`off`, `tx`, `rx`, `tws`],
  RX_GROUP_NAMES = [`HighPick Audio`, `Speaker 01`, `Speaker 02`, `Speaker 03`],
  GLOBAL_SETTING_TIMEOUT = 6e4,
  TIMEOUT_ST = GLOBAL_SETTING_TIMEOUT,
  TIMEOUT_CT = GLOBAL_SETTING_TIMEOUT,
  TIMEOUT_WT = GLOBAL_SETTING_TIMEOUT,
  TIMEOUT_TT = GLOBAL_SETTING_TIMEOUT,
  TIMEOUT_DT = 5e3,
  TIMEOUT_KT = 120 * 1e3,
  TONE_LABELS = {
    bass: `低音`,
    treble: `高音`,
  },
  MAX_ = 6;
function resolvePage(e, t, n, r, i, a) {
  return !e || t === `off`
    ? `off`
    : a
      ? `volume`
      : t === `boot`
        ? `boot`
        : (t === `white-noise` && i === `低亮`) || !n
          ? `off`
          : r;
}
function ringAnimationStyle() {
  let e = typeof performance > `u` ? 0 : performance.now() / 1e3;
  return {
    "--ring-breath-delay": `-${(e % 2.7).toFixed(3)}s`,
    "--ring-neon-spin-delay": `-${(e % 2.2).toFixed(3)}s`,
    "--ring-neon-pulse-delay": `-${(e % 0.9).toFixed(3)}s`,
  };
}
function eqToLightMode(e) {
  return e === `movie`
    ? `movie`
    : e === `concert`
      ? `concert`
      : e === `party`
        ? `party`
        : e === `night`
          ? `off`
          : `music`;
}
function App() {
  let [e, t] = useState(!1),
    [n, r] = useState(`off`),
    [i, a] = useState(0),
    [o, s] = useState(0),
    [c, l] = useState(!1),
    [m, h] = useState(`bluetooth`),
    [g, v] = useState(`bluetooth`),
    // AUX 在软件里默认已连接；BL-5 里始终可见可选，USB 仍永远不可用。
    [x, ee] = useState(!0),
    [te, ne] = useState(!1),
    [re, w] = useState(null),
    [ie, oe] = useState(`off`),
    [se, ce] = useState(!1),
    [le, ue] = useState(`music`),
    [de, pe] = useState(5),
    [me, D] = useState(0),
    [O, k] = useState(`off`),
    [he, _e] = useState(`off`),
    [ye, be] = useState(!1),
    [Se, Ce] = useState(!1),
    [we, Ee] = useState(!1),
    [De, Oe] = useState(0),
    // 闹钟：只固定「3 条」数量，每条的时间/重复/铃声/开关/音量都以画面2 DIY 确认后的值为准
    [alarms, setAlarms] = useState(() => [
      {
        enabled: !0,
        hour: 13,
        minute: 30,
        repeat: `每天`,
        sound: `山间鸟鸣`,
        volume: 30,
      },
      {
        enabled: !1,
        hour: 7,
        minute: 30,
        repeat: `工作日`,
        sound: `山间鸟鸣`,
        volume: 30,
      },
      {
        enabled: !0,
        hour: 18,
        minute: 0,
        repeat: `工作日`,
        sound: `山间鸟鸣`,
        volume: 30,
      },
    ]),
    [alarmCursor, setAlarmCursor] = useState(0),
    [A, Ue] = useState(`view`),
    [We, Ge] = useState({
      enabled: !1,
      hour: 7,
      minute: 30,
      repeat: `工作日`,
      sound: `山间鸟鸣`,
      // 该闹钟自己的铃声音量，独立于系统音量
      volume: 30,
    }),
    [Ke, qe] = useState(`hour`),
    // 画面2「铃声预览」环节旋转表冠调音量：显示 2s「设置音量」浮层
    [alarmVolumeShown, setAlarmVolumeShown] = useState(!1),
    [Je, Xe] = useState(0),
    [Ze, Qe] = useState(30),
    [$e, j] = useState(`默认`),
    [et, tt] = useState(`林间微风`),
    [M, rt] = useState(`setting`),
    [it, at] = useState({
      durationHour: 0,
      durationMinute: 30,
      brightness: `默认`,
      sound: `林间微风`,
    }),
    [ot, st] = useState(`durationMinute`),
    [ct, lt] = useState(1800),
    // 开机默认未在播歌：HM-1-S2（主页 1 播歌映射）只在真正播歌后出现
    [It, Lt] = useState(!1),
    // 音乐播歌会话是否存在：暂停时仍为 true，专门驱动主页 HM-1-S2 的歌曲字段显示；
    // 与 It（是否正在播放、控制滚动与进度）解耦，长按蓝牙清空 / 关机时归零。
    [musicActive, setMusicActive] = useState(!1),
    // 歌词页首次解锁：本次开机必须完成「连接蓝牙」后才允许首次播放进入歌词页
    [lyricsUnlocked, setLyricsUnlocked] = useState(!1),
    // Rx-3 已加入的音响组名（随 Rx-2 所选子项变化）
    [rxJoinedGroup, setRxJoinedGroup] = useState(`HighPick Audio`),
    [Rt, zt] = useState(0),
    [trackIndex, setTrackIndex] = useState(0),
    [Bt, Vt] = useState(42),
    [Ht, P] = useState(!1),
    [Ut, Wt] = useState({
      bass: 0,
      treble: 0,
    }),
    [Gt, Kt] = useState(null),
    [qt, Jt] = useState(18),
    [Yt, Xt] = useState(!1),
    Zt = useRef(`home`),
    Qt = useRef(void 0),
    $t = useRef(void 0),
    en = useRef(`home`),
    tn = useRef(void 0),
    nn = useRef(`home`),
    F = useRef(void 0),
    rn = useRef(void 0),
    // 闹钟主页长按清空后的「闹钟已关闭」2s 反馈定时器
    alarmCloseTimer = useRef(void 0),
    // Auracast / TWS 长按清空后的「功能已关闭」2s 反馈定时器
    auracastCloseTimer = useRef(void 0),
    // 画面2 铃声环节调音量时「设置音量」浮层的 2s 收起定时器
    alarmVolTimer = useRef(void 0);
  useRef(!1);
  let an = useRef(`home`),
    on = useRef(void 0),
    sn = useRef(0),
    cn = useRef(`home`),
    ln = useRef(void 0),
    un = useRef(`home`),
    dn = useRef(void 0),
    fn = useRef(void 0),
    pn = useRef(void 0),
    mn = useRef(void 0),
    hn = useRef(void 0),
    gn = useRef(void 0);
  useRef(!1);
  let _n = useRef(void 0),
    vn = useRef(void 0),
    yn = useRef(void 0),
    wn = useRef(null),
    I = useRef(0),
    Tn = useRef(0),
    shutdownTimer = useRef(void 0),
    Sn = useRef(void 0),
    Cn = useRef(void 0),
    auracastTimer = useRef(void 0),
    preScreensaverPage = useRef(`home`),
    powerRef = useRef(e),
    pageRef = useRef(n);
  powerRef.current = e;
  pageRef.current = n;
  // 单主题：只保留 b（棕橙），软件内不再存在任何主题切换逻辑与分支。
  const u = `b`;
  (useEffect(() => {
    n !== `bluetooth` && window.clearTimeout(Qt.current);
  }, [n]),
    useEffect(() => {
      n !== `input-source` && window.clearTimeout(tn.current);
    }, [n]),
    useEffect(() => {
      n !== `alarm` && window.clearTimeout(F.current);
    }, [n]),
    useEffect(() => {
      n !== `mode-overlay` && window.clearTimeout(on.current);
    }, [n]),
    useEffect(() => {
      n !== `white-noise` && window.clearTimeout(ln.current);
    }, [n]),
    useEffect(() => {
      if (n !== `white-noise` || M !== `play` || !It || ct <= 0) return;
      let e = window.setTimeout(() => {
        lt((e) => Math.max(0, e - 1));
      }, 1e3);
      return () => window.clearTimeout(e);
    }, [It, n, M, ct]),
    // 歌曲进度提升到 App 层：只要「正在播放」，不管当前停在哪一页都逐秒推进
    //（后台播放语义：回主页 / 切到别的页面时歌没停，进度必须继续走，不得冻结或归零）。
    // 只有两个动作会改变进度位置：暂停（It=false，表停但值保留）、切歌（switchTrack 显式 zt(0)）。
    // 返回类手势一律不碰进度。
    useEffect(() => {
      if (!It) return;
      let e = window.setInterval(() => {
        zt((v) => (v >= TRACK_DURATION_SEC ? 0 : v + 1));
      }, 1e3);
      return () => window.clearInterval(e);
    }, [It]),
    useEffect(
      () => () => {
        (window.clearTimeout(Qt.current),
          window.clearTimeout($t.current),
          window.clearTimeout(tn.current),
          window.clearTimeout(F.current),
          window.clearTimeout(rn.current),
          window.clearTimeout(on.current),
          window.clearTimeout(ln.current),
          window.clearTimeout(dn.current),
          window.clearTimeout(fn.current),
          window.clearTimeout(pn.current),
          window.clearTimeout(mn.current),
          window.clearTimeout(hn.current),
          window.clearTimeout(gn.current),
          window.clearTimeout(_n.current),
          window.clearTimeout(vn.current),
          window.clearTimeout(yn.current),
          window.clearTimeout(Sn.current),
          window.clearTimeout(auracastTimer.current),
          window.clearTimeout(auracastCloseTimer.current),
          window.clearTimeout(shutdownTimer.current));
      },
      [],
    ));
  let En = EQ_MODES[o],
    Dn = te && ie === `connected`,
    On = (m === `bluetooth` && Dn) || (m === `aux` && x),
    // 音源可用性：蓝牙/立体声取决于实际连接，USB 始终未连接；未连接项不可选中。
    isSourceConnected = (id) => (id === `bluetooth` ? Dn : id === `aux` ? x : !1),
    availableSources = INPUT_SOURCES.filter(isSourceConnected),
    // 播歌严格只在蓝牙已连接且本次开机已解锁时允许。
    // AUX 虽默认已连接，但蓝牙被长按清空关闭后，HM-1-S2 与 HM-2 都必须禁用。
    canEnterLyrics = () => !!Dn && !!lyricsUnlocked,
    kn = re ?? (te ? ie : `off`),
    // 只有「音量大旋钮」浮层会点亮外圈灯光；旋转低音/高音两个小旋钮时不再触发灯光跟随模拟
    An = resolvePage(e, n, se, le, n === `white-noise` && M === `setting` ? it.brightness : $e, Ht),
    jn =
      n === `bluetooth` || n === `input-source`
        ? CONTROLS.BLUETOOTH
        : n === `alarm`
          ? CONTROLS.EQ_ALARM
          : n === `auracast`
            ? CONTROLS.AURACAST
            : n === `white-noise`
              ? CONTROLS.WHITE_NOISE
              : n === `music`
                ? CONTROLS.PLAY
                : void 0,
    Mn = useMemo(
      () => ({
        homeItems: HOME_CARDS,
        homeIndex: i,
        modeItems: EQ_MODES,
        modeIndex: o,
        activeMode: En,
        screenTheme: u,
        alarmEnabled: alarms.some((item) => item.enabled),
        isBluetoothConnected: Dn,
        twsEnabled: ye,
        auracastTxEnabled: Se,
        auracastRxEnabled: we,
        inputSource: m,
        inputSourceSelected: x,
        isPlaying: It,
        trackActive: musicActive,
        trackTitle: (TRACKS[trackIndex] ?? TRACKS[0]).title,
        volume: Bt,
      }),
      [En, alarms, we, Se, i, m, x, Dn, It, musicActive, o, u, ye, Bt, trackIndex],
    ),
    // 120s 全局无操作 → 屏保；任意按键/旋钮重置，与 60s 页面计时并行独立。
    resetIdle = () => {
      window.clearTimeout(Sn.current);
      Sn.current = window.setTimeout(() => {
        let page = pageRef.current;
        if (!powerRef.current || page === `off` || page === `boot` || page === `home-watch`) return;
        preScreensaverPage.current = page;
        P(!1);
        Kt(null);
        r(`home-watch`);
      }, TIMEOUT_KT);
    },
    // TWS / RX / TX 画面出现后 60s 无 ok 则放弃返回（≡短按一次返回键）；
    // 中途任意按键、2s 自动跳、点按 ok 都重置这段计时。
    resetAuracastTimeout = (force = !1) => {
      window.clearTimeout(auracastTimer.current);
      if (!force && n !== `auracast`) return;
      auracastTimer.current = window.setTimeout(() => {
        // 超时等同一次返回：已成功（Tx 建组 / Rx 已加入 / TWS 配对）保留小标，
        // 未成功的搜索中 / 配对中 / 列表才视为放弃回滚。
        ye || Se || we ? auracastExitKeepState() : hr();
      }, GLOBAL_SETTING_TIMEOUT);
    },
    Nn = () => {
      (window.clearTimeout(shutdownTimer.current),
        t(!0),
        l(!1),
        ce(!1),
        D(0),
        setLyricsUnlocked(!1),
        window.clearTimeout(yn.current),
        r(`boot`),
        resetIdle());
    },
    Pn = () => {
      // 关机：无 logo 停留，直接切全黑屏
      (window.clearTimeout(shutdownTimer.current),
        t(!1),
        l(!1),
        ce(!1),
        D(0),
        be(!1),
        Ce(!1),
        Ee(!1),
        r(`off`),
        P(!1),
        Kt(null),
        window.clearTimeout(Qt.current),
        window.clearTimeout($t.current),
        window.clearTimeout(tn.current),
        window.clearTimeout(F.current),
        window.clearTimeout(rn.current),
        window.clearTimeout(on.current),
        window.clearTimeout(ln.current),
        window.clearTimeout(dn.current),
        window.clearTimeout(fn.current),
        window.clearTimeout(pn.current),
        window.clearTimeout(mn.current),
        window.clearTimeout(hn.current),
        window.clearTimeout(gn.current),
        window.clearTimeout(_n.current),
        window.clearTimeout(vn.current),
        window.clearTimeout(yn.current),
        window.clearTimeout(Sn.current),
        window.clearTimeout(auracastTimer.current));
    },
    Fn = () => {
      if (!e) {
        Nn();
        return;
      }
      l((e) => !e);
    },
    In = () => {
      e && Pn();
    },
    Ln = (n) => {
      (e || t(!0), r(n));
    },
    Rn = (e = 4e3) => {
      (window.clearTimeout(Qt.current),
        (Qt.current = window.setTimeout(() => {
          w(null);
          let e = Zt.current;
          if (e === `off`) {
            (t(!1), r(`off`));
            return;
          }
          r(e);
        }, e)));
    },
    zn = () => {
      e &&
        (window.clearTimeout(Qt.current),
        window.clearTimeout($t.current),
        (Zt.current = e && n !== `boot` && n !== `bluetooth` ? n : `home`),
        ne(!0),
        oe(`connected`),
        w(`pairing`),
        Ln(`bluetooth`),
        ($t.current = window.setTimeout(() => {
          // 蓝牙连接完成：首次允许进入歌词页的链路在此解锁；AUX 默认保持已连接。
          (w(`connected`), h(`bluetooth`), v(`bluetooth`), setLyricsUnlocked(!0));
        }, 2e3)),
        Rn(4e3));
    },
    Bn = () => {
      // 长按蓝牙：清空并关闭蓝牙连接，先显示 2s「蓝牙已关闭」反馈画面后自动返回。
      // 同时撤销播歌解锁、停掉播放并退出 HM-1-S2 / HM-2；
      // AUX 保持软件默认已连接，但不会重新打开播歌入口。
      if (!e) return;
      (window.clearTimeout(Qt.current),
        window.clearTimeout($t.current),
        ne(!1),
        oe(`off`),
        ee(!0),
        h(`aux`),
        v(`aux`),
        setLyricsUnlocked(!1),
        Lt(!1),
        setMusicActive(!1),
        zt(0));
      if (Zt.current === `music`) Zt.current = `home`;
      if (en.current === `music`) en.current = `home`;
      // 反馈页返回目标固定为主页（关闭后播歌被禁用，不回音乐页）。
      Zt.current = `home`;
      w(`off`);
      Ln(`bluetooth`);
      // 2s 后清除反馈画面并回主页；期间短按蓝牙可再次连接打开。
      Rn(2e3);
    },
    Vn = (source = g) => {
      // 未连接音源不可确认；若当前光标落在失效项，退回第一个已连接音源。
      let target = availableSources.includes(source) ? source : availableSources[0];
      if (!target) return;
      // 确认音源只切换「当前音源」（主页图标置顶为该项），
      // 不改写任何音源的连接状态：AUX 始终保留原来的已连接标记，
      // 再次双击进 BL-5 时 AUX 仍显示「已连接」且可选。
      (window.clearTimeout(tn.current), h(target), v(target));
      let back = en.current;
      r(back && back !== `off` ? back : `home`);
    },
    // BL-5 输入源：短按返回键 = 放弃切换、恢复实际输入源并返回
    inputCancel = () => {
      (window.clearTimeout(tn.current),
        v(m),
        r(en.current && en.current !== `off` ? en.current : `home`));
    },
    Hn = (e = g) => {
      (window.clearTimeout(tn.current),
        (tn.current = window.setTimeout(() => {
          Vn(e);
        }, TIMEOUT_WT)));
    },
    Un = (step) => {
      // 光标只在「已连接」音源间轮动；USB 永远未连接，蓝牙未连接时同样跳过。
      if (!availableSources.length) return;
      v((current) => {
        let idx = availableSources.indexOf(current),
          target =
            idx < 0
              ? availableSources[0]
              : availableSources[(idx + step + availableSources.length) % availableSources.length];
        return (Hn(target), target);
      });
    },
    Wn = () => {
      e &&
        (window.clearTimeout(tn.current),
        window.clearTimeout(Qt.current),
        window.clearTimeout($t.current),
        window.clearTimeout(F.current),
        window.clearTimeout(on.current),
        window.clearTimeout(ln.current),
        window.clearTimeout(_n.current),
        w(null),
        P(!1),
        n !== `input-source` && (en.current = e && n !== `boot` ? n : `home`),
        // 光标初始落在「已连接」音源：当前音源未连接时退到第一个可用音源，
        // 避免进入后没有任何高亮条（设计稿进页即高亮 AUX 行）。
        v(availableSources.includes(m) ? m : (availableSources[0] ?? m)),
        r(`input-source`),
        Hn(m));
    },
    Gn = () => {
      if (e) {
        if (
          (window.clearTimeout(Qt.current),
          window.clearTimeout(F.current),
          window.clearTimeout(_n.current),
          P(!1),
          n === `mode-overlay`)
        ) {
          ti();
          return;
        }
        ((an.current = e && n !== `boot` ? n : `home`), (sn.current = o), r(`mode-overlay`), Kn());
      }
    },
    Kn = () => {
      (window.clearTimeout(on.current),
        (on.current = window.setTimeout(() => {
          r(an.current === `off` ? `home` : an.current);
        }, TIMEOUT_TT)));
    },
    // 模式浮层：短按返回键 = 放弃本次轮动，恢复进入前的模式
    modeCancel = () => {
      window.clearTimeout(on.current);
      let idx = sn.current,
        mode = EQ_MODES[idx] ?? EQ_MODES[0];
      (s(idx),
        l(mode.id === `night`),
        ue(mode.id === `night` ? `music` : eqToLightMode(mode.id)),
        r(an.current === `off` ? `home` : an.current));
    },
    qn = (e) => {
      (window.clearTimeout(F.current),
        (F.current = window.setTimeout(() => {
          (r(nn.current === `off` ? `off` : nn.current), nn.current === `off` && t(!1));
        }, e)));
    },
    qnAlarm = () => {
      window.clearTimeout(F.current);
      F.current = window.setTimeout(() => {
        er(!1);
      }, ALARM_SETTING_TIMEOUT);
    },
    Jn = () => {
      (window.clearTimeout(F.current),
        r(nn.current === `off` ? `off` : nn.current),
        nn.current === `off` && t(!1));
    },
    Yn = () => {
      e &&
        (window.clearTimeout(Qt.current),
        window.clearTimeout(F.current),
        window.clearTimeout(_n.current),
        P(!1),
        // 闹钟与白噪音编辑平级：不论从哪里进入，返回都回到上一级主页
        (nn.current = `home`),
        Ue(`view`),
        Ln(`alarm`),
        qn(TIMEOUT_CT));
    },
    // 进入画面2：编辑「列表光标所在」的那条闹钟。
    // forceOn：双击闹钟键直达编辑页，草稿直接按开启态进入。
    Xn = (forceOn = !1) => {
      let current = alarms[alarmCursor] ?? alarms[0];
      e &&
        (window.clearTimeout(Qt.current),
        window.clearTimeout(F.current),
        window.clearTimeout(_n.current),
        P(!1),
        // 闹钟编辑返回固定回主页，绝不跳到白噪音编辑
        (nn.current = `home`),
        Ge({
          ...current,
          enabled: forceOn || current.enabled,
        }),
        qe(`hour`),
        Ue(`setting`),
        Ln(`alarm`),
        qnAlarm());
    },
    Zn = () => {
      if (n === `alarm` && A === `setting`) {
        Jn();
        return;
      }
      if (n === `home` && alarms.some((item) => item.enabled)) {
        setAlarms((list) => list.map((item) => ({ ...item, enabled: !1 })));
        return;
      }
      Xn();
    },
    // 长按闹钟键「清空/关闭」闹钟：列表里所有闹钟一并关闭，显示 2s「闹钟已关闭」
    // 整图反馈后回主页；与蓝牙长按关闭的反馈节奏一致。
    alarmClearFeedback = () => {
      window.clearTimeout(F.current);
      window.clearTimeout(alarmCloseTimer.current);
      setAlarms((list) => list.map((item) => ({ ...item, enabled: !1 })));
      nn.current = `home`;
      r(`alarm-closed`);
      alarmCloseTimer.current = window.setTimeout(() => {
        r(`home`);
      }, 2e3);
    },
    // 画面2 数值调节：
    // · 光标在「铃声」环节时，表冠只调「该闹钟自己的铃声音量」（0-100，独立于系统音量），
    //   并弹 2s「设置音量」浮层（与系统音量浮层同一套操作/视觉逻辑）；
    // · 其余字段按字段改值（时 ±1 / 分 ±5 / 重复与铃声轮动选项）。
    Qn = (e, viaWheel = !1) =>
      A === `setting`
        ? Ke === `sound` && viaWheel
          ? (Ge((t) => {
              let base = typeof t.volume === `number` ? t.volume : 30;
              return {
                ...t,
                volume: Math.max(0, Math.min(100, base + e * 5)),
              };
            }),
            alarmVolShow(),
            qnAlarm(),
            !0)
          : (Ge((t) => {
              if (Ke === `hour`)
                return {
                  ...t,
                  hour: (t.hour + e + 24) % 24,
                };
              if (Ke === `minute`)
                return {
                  ...t,
                  minute: (t.minute + e * 5 + 60) % 60,
                };
              if (Ke === `repeat`) {
                let n = REPEAT_OPTIONS.indexOf(t.repeat);
                return {
                  ...t,
                  repeat: REPEAT_OPTIONS[(n + e + REPEAT_OPTIONS.length) % REPEAT_OPTIONS.length],
                };
              }
              let n = ALARM_SOUNDS.indexOf(t.sound);
              return {
                ...t,
                sound: ALARM_SOUNDS[(n + e + ALARM_SOUNDS.length) % ALARM_SOUNDS.length],
              };
            }),
            qnAlarm(),
            !0)
        : !1,
    // 画面2 光标：小时 → 分钟 → 重复 → 铃声，上下循环移动（上=Auracast 键、下=灯光键）
    $n = (direction) => {
      if (A !== `setting`) return !1;
      let step = direction === `up` ? -1 : 1,
        index = ALARM_FIELDS.indexOf(Ke),
        next =
          ALARM_FIELDS[((index < 0 ? 0 : index) + step + ALARM_FIELDS.length) % ALARM_FIELDS.length];
      qe(next);
      qnAlarm();
      return !0;
    },
    // 画面1 光标：3 条闹钟上下循环移动
    alarmCursorMove = (direction) => {
      let step = direction === `up` ? -1 : 1;
      setAlarmCursor((index) => (index + step + alarms.length) % alarms.length);
      qn(TIMEOUT_CT);
    },
    // 画面1 左/右键：把光标这条直接关（左）或不带编辑地开（右）
    alarmToggleCursor = (on) => {
      setAlarms((list) =>
        list.map((item, index) => (index === alarmCursor ? { ...item, enabled: on } : item)),
      );
      qn(TIMEOUT_CT);
    },
    // 画面2「设置音量」浮层：表冠每动一次续 2s，超时自动收起
    alarmVolShow = () => {
      setAlarmVolumeShown(!0);
      window.clearTimeout(alarmVolTimer.current);
      alarmVolTimer.current = window.setTimeout(() => setAlarmVolumeShown(!1), 2e3);
    },
    $s = (direction) => {
      if (M !== `setting`) return !1;
      // 「遥控器式就近移动」白噪音版：顶层 1 时 / 2 分，底层 9 声音；亮度灰态不参与。
      // 上下走层级链（顶层↔底层各自闭环），左右走同层链（1↔2 闭环）；底层无同层项则忽略。
      const TABLE = {
        up: { 1: 9, 2: 9, 9: 1 },
        down: { 1: 9, 2: 9, 9: 1 },
        right: { 1: 2, 2: 1 },
        left: { 1: 2, 2: 1 },
      };
      const next = TABLE[direction]?.[WHITE_NOISE_FIELD_POSITIONS[ot]];
      if (next === undefined) return !1;
      st(WHITE_NOISE_FIELDS.find((field) => WHITE_NOISE_FIELD_POSITIONS[field] === next));
      nr();
      return !0;
    },
    // 画面2 → 保存并返回画面1：把草稿写回列表光标那条闹钟；保存即视为开启该条。
    er = (force = !1) => {
      (window.clearTimeout(F.current),
        window.clearTimeout(alarmVolTimer.current),
        setAlarmVolumeShown(!1),
        setAlarms((list) =>
          list.map((item, index) =>
            index === alarmCursor
              ? {
                  ...We,
                  enabled: !0,
                }
              : item,
          ),
        ),
        Ue(`view`),
        qn(TIMEOUT_CT));
    },
    // 画面2 返回键：放弃本次修改，退回画面1（列表保持原值）
    alarmCancel = () => {
      (window.clearTimeout(F.current),
        window.clearTimeout(alarmVolTimer.current),
        setAlarmVolumeShown(!1),
        Ue(`view`),
        qn(TIMEOUT_CT));
    },
    tr = () => {
      let e = ALARM_FIELDS.indexOf(Ke);
      if (e >= 0 && e < ALARM_FIELDS.length - 1) {
        (qe(ALARM_FIELDS[e + 1]), qnAlarm());
        return;
      }
      er();
    },
    // 播放键短按 / 60 秒无操作：确认当前白噪音编辑并返回进入前的页面
    wnConfirm = () => {
      (window.clearTimeout(ln.current),
        Xe(it.durationHour),
        Qe(it.durationMinute),
        j(it.brightness),
        tt(it.sound),
        Lt(!1),
        rt(`setting`),
        r(cn.current && cn.current !== `off` ? cn.current : `home`));
    },
    // 白噪音编辑页：60s 超时 / 短按返回键 = 放弃、不播放、返回进入前的页面
    wnCancel = () => {
      (window.clearTimeout(ln.current),
        Lt(!1),
        rt(`setting`),
        r(cn.current && cn.current !== `off` ? cn.current : `home`));
    },
    nr = () => {
      (window.clearTimeout(ln.current),
        (ln.current = window.setTimeout(() => {
          wnCancel();
        }, TIMEOUT_ST)));
    },
    rr = () => {
      e &&
        (window.clearTimeout(Qt.current),
        window.clearTimeout(F.current),
        window.clearTimeout(on.current),
        window.clearTimeout(_n.current),
        P(!1),
        // 白噪音编辑返回固定回主页，绝不跳到闹钟编辑
        (cn.current = `home`),
        at({
          durationHour: Je,
          durationMinute: Ze,
          brightness: $e,
          sound: et,
        }),
        st(`durationMinute`),
        rt(`setting`),
        r(`white-noise`),
        nr());
    },
    ir = (e) => {
      (Xe(e.durationHour),
        Qe(e.durationMinute),
        j(e.brightness),
        tt(e.sound),
        lt((e.durationHour * 60 + e.durationMinute) * 60),
        rt(`play`),
        Lt(!0),
        window.clearTimeout(ln.current),
        r(`white-noise`));
    },
    ar = (e) => {
      tt((t) => {
        let n = WHITE_NOISE_SOUNDS.indexOf(t);
        return WHITE_NOISE_SOUNDS[
          ((n >= 0 ? n : 0) + e + WHITE_NOISE_SOUNDS.length) % WHITE_NOISE_SOUNDS.length
        ];
      });
    },
    or = (e) =>
      M === `setting`
        ? (at((t) => {
            if (ot === `durationHour`)
              return {
                ...t,
                durationHour: (t.durationHour + e + 13) % 13,
              };
            if (ot === `durationMinute`)
              return {
                ...t,
                durationMinute: (t.durationMinute + e * 5 + 65) % 65,
              };
            if (ot === `brightness`) {
              let n = BRIGHTNESS_OPTIONS.indexOf(t.brightness);
              return {
                ...t,
                brightness:
                  BRIGHTNESS_OPTIONS[(n + e + BRIGHTNESS_OPTIONS.length) % BRIGHTNESS_OPTIONS.length],
              };
            }
            let n = WHITE_NOISE_SOUNDS.indexOf(t.sound);
            return {
              ...t,
              sound: WHITE_NOISE_SOUNDS[(n + e + WHITE_NOISE_SOUNDS.length) % WHITE_NOISE_SOUNDS.length],
            };
          }),
          nr(),
          !0)
        : !1,
    sr = (e) =>
      M === `setting`
        ? (st(
            (t) =>
              WHITE_NOISE_FIELDS[
                (WHITE_NOISE_FIELDS.indexOf(t) + e + WHITE_NOISE_FIELDS.length) % WHITE_NOISE_FIELDS.length
              ],
          ),
          nr(),
          !0)
        : !1,
    cr = () => {
      ir(it);
    },
    lr = () => {
      let e = WHITE_NOISE_FIELDS.indexOf(ot);
      if (e >= 0 && e < WHITE_NOISE_FIELDS.length - 1) {
        (st(WHITE_NOISE_FIELDS[e + 1]), nr());
        return;
      }
      cr();
    },
    ur = () => {
      e &&
        ((cn.current = `home`),
        ir({
          durationHour: 0,
          durationMinute: 15,
          brightness: $e,
          sound: et,
        }));
    },
    dr = () => {
      if ((Lt(!1), rt(`setting`), lt(0), window.clearTimeout(ln.current), n === `white-noise`)) {
        // 播放页按返回：回到设置菜单（不播放），并恢复末次设置、重开 60s 超时
        if (M === `play`) {
          (at({ durationHour: Je, durationMinute: Ze, brightness: $e, sound: et }), st(`durationMinute`), nr());
          return;
        }
        let e = cn.current;
        r(e && e !== `off` ? e : `home`);
      }
    },
    fr = (t) => {
      e &&
        (window.clearTimeout(Qt.current),
        window.clearTimeout(F.current),
        window.clearTimeout(on.current),
        window.clearTimeout(ln.current),
        window.clearTimeout(dn.current),
        window.clearTimeout(fn.current),
        window.clearTimeout(pn.current),
        window.clearTimeout(mn.current),
        window.clearTimeout(hn.current),
        window.clearTimeout(_n.current),
        P(!1),
        (un.current = n === `auracast` ? un.current : e && n !== `boot` ? n : `home`),
        k(t),
        _e(t === `tws` ? `tws-pairing` : t === `rx` ? `rx-search` : t),
        r(`auracast`),
        t === `tx` && (Ce(!0), Ee(!1), be(!1)),
        t === `tws` &&
          (fn.current = window.setTimeout(() => {
            // 2s 自动跳：TWS-1 配对中 → TWS-2 配对成功，并从新画面重新起算 60s
            (be(!0), Ce(!1), Ee(!1), _e(`tws-connected`), resetAuracastTimeout(!0));
          }, 2e3)),
        t === `rx` &&
          (Oe(0),
          (mn.current = window.setTimeout(() => {
            // 2s 自动跳：RX-1 搜索中 → RX-2 音响组列表，并从新画面重新起算 60s
            (_e(`rx-list`), resetAuracastTimeout(!0));
          }, 2e3))),
        resetAuracastTimeout(!0));
    },
    pr = () => {
      e &&
        (window.clearTimeout(fn.current),
        window.clearTimeout(pn.current),
        (un.current = n === `auracast` ? un.current : e && n !== `boot` ? n : `home`),
        k(`tws`),
        _e(`tws-connected`),
        r(`auracast`),
        resetAuracastTimeout(!0));
    },
    mr = () => {
      e &&
        (window.clearTimeout(dn.current),
        (un.current = n === `auracast` ? un.current : e && n !== `boot` ? n : `home`),
        k(`tx`),
        _e(`tx`),
        r(`auracast`),
        resetAuracastTimeout(!0));
    },
    hr = () => {
      (window.clearTimeout(dn.current),
        window.clearTimeout(fn.current),
        window.clearTimeout(pn.current),
        window.clearTimeout(mn.current),
        window.clearTimeout(hn.current),
        window.clearTimeout(auracastTimer.current),
        k(`off`),
        _e(`off`),
        // 超时 / 短按返回 = 放弃：未确认的 TWS / TX / RX 连接状态一并回滚
        be(!1),
        Ce(!1),
        Ee(!1),
        pageRef.current === `auracast` &&
          r(un.current && un.current !== `off` ? un.current : `home`));
    },
    // 退出 Auracast 页面但保留已成功的连接态（Tx 已建组 / Rx 已加入 / TWS 已配对）：
    // 回主页后按状态显示 Auracast 三角标或 TWS 耳机标，只有长按 Auracast 才清空。
    auracastExitKeepState = () => {
      (window.clearTimeout(dn.current),
        window.clearTimeout(fn.current),
        window.clearTimeout(pn.current),
        window.clearTimeout(mn.current),
        window.clearTimeout(hn.current),
        window.clearTimeout(auracastTimer.current),
        k(`off`),
        _e(`off`),
        pageRef.current === `auracast` &&
          r(un.current && un.current !== `off` ? un.current : `home`));
    },
    auracastBack = () => {
      // Rx-3（已加入）手动返回 → 回 Rx-2 重新显示选组 overlay，保留已加入态与所选组。
      if (n === `auracast` && he === `rx-joined`) {
        (window.clearTimeout(fn.current),
          window.clearTimeout(pn.current),
          window.clearTimeout(mn.current),
          window.clearTimeout(hn.current),
          _e(`rx-list`),
          r(`auracast`),
          resetAuracastTimeout(!0));
        return;
      }
      // TWS-2（配对成功）手动返回 → 保留 TWS 连接，回主页显示 TWS 图标。
      if (n === `auracast` && he === `tws-connected` && ye) {
        (window.clearTimeout(fn.current),
          window.clearTimeout(auracastTimer.current),
          r(un.current && un.current !== `off` ? un.current : `home`));
        return;
      }
      // 其它「已成功」态（Tx 建组后退出、Rx 已加入后从 RX-2 退出）
      // 同样保留状态回主页，主页显示 Auracast 小标；未成功的才视为放弃。
      if (ye || Se || we) {
        auracastExitKeepState();
        return;
      }
      // 其余（搜索中 / 列表未加入 / 配对中）视为放弃。
      hr();
    },
    // 长按 Auracast 清空：Tx 建组 / Rx 加组 / TWS 配对 任一成功态都走这里。
    // 先关掉全部 Auracast 与 TWS 状态，再显示 2s「功能已关闭·请重试」整图反馈，
    // 2s 后自动回主页；此时主页的 Auracast 三角标与 TWS 耳机标都已消失。
    auracastClearFeedback = () => {
      (window.clearTimeout(dn.current),
        window.clearTimeout(fn.current),
        window.clearTimeout(pn.current),
        window.clearTimeout(mn.current),
        window.clearTimeout(hn.current),
        window.clearTimeout(auracastTimer.current),
        window.clearTimeout(auracastCloseTimer.current),
        k(`off`),
        _e(`off`),
        be(!1),
        Ce(!1),
        Ee(!1),
        r(`auracast-closed`));
      auracastCloseTimer.current = window.setTimeout(() => {
        r(`home`);
      }, 2e3);
    },
    vr = () => {
      e &&
        (window.clearTimeout(mn.current),
        window.clearTimeout(hn.current),
        (un.current = n === `auracast` ? un.current : e && n !== `boot` ? n : `home`),
        k(`rx`),
        _e(`rx-joined`),
        r(`auracast`),
        resetAuracastTimeout(!0));
    },
    yr = () => {
      (setRxJoinedGroup(RX_GROUP_NAMES[De] ?? RX_GROUP_NAMES[0]), Ee(!0), Ce(!1), be(!1), vr());
    },
    xr = () => {
      !e ||
        n === `home` ||
        n === `off` ||
        (window.clearTimeout(Qt.current),
        window.clearTimeout(F.current),
        window.clearTimeout(on.current),
        window.clearTimeout(ln.current),
        window.clearTimeout(_n.current),
        P(!1),
        n === `white-noise` && M === `play` && Lt(!1),
        r(`home`));
    },
    Er = (e) => {
      a((t) => (t + e + HOME_CARDS.length) % HOME_CARDS.length);
    },
    Dr = (e) => {
      s((t) => (t + e + EQ_MODES.length) % EQ_MODES.length);
    },
    Or = (e) => {
      let t = EQ_MODES[e] ?? EQ_MODES[0];
      if ((s(e), l(t.id === `night`), t.id === `night`)) {
        (ce(!1), ue(`music`), D(0), window.clearTimeout(yn.current));
        return;
      }
      ue(eqToLightMode(t.id));
    },
    kr = () => {
      s((e) => {
        let t = (e + 1 + EQ_MODES.length) % EQ_MODES.length;
        sn.current = t;
        let n = EQ_MODES[t] ?? EQ_MODES[0];
        return (
          l(n.id === `night`),
          n.id === `night`
            ? (ce(!1), ue(`music`), D(0), window.clearTimeout(yn.current))
            : ue(eqToLightMode(n.id)),
          t
        );
      });
    },
    Ar = (e) => {
      (s((t) => {
        let n = (t + e + EQ_MODES.length) % EQ_MODES.length;
        sn.current = n;
        let r = EQ_MODES[n] ?? EQ_MODES[0];
        return (
          l(r.id === `night`),
          r.id === `night`
            ? (ce(!1), ue(`music`), D(0), window.clearTimeout(yn.current))
            : ue(eqToLightMode(r.id)),
          n
        );
      }),
        Kn());
    },
    jr = () => {
      // 已无多视图切换：任何「切页」动作都回到播歌默认主页 HM-2
      zt(0);
    },
    switchTrack = (delta) => {
      // 简易切歌：两首循环、进度归零、从 0 开始播，key 重建触发一次淡入
      (setTrackIndex((i) => (i + delta + TRACKS.length) % TRACKS.length), zt(0), Lt(!0), setMusicActive(!0));
    },
    Mr = (e) => {
      Oe((t) => (t + e + RX_GROUP_NAMES.length) % RX_GROUP_NAMES.length);
    },
    Nr = () => {
      // 返回键长按：手动进屏保（保留）。记录进屏保前那一页，任意键返回该页。
      !e ||
        (window.clearTimeout(_n.current),
        window.clearTimeout(vn.current),
        P(!1),
        Kt(null),
        (preScreensaverPage.current =
          pageRef.current === `home-watch` ? `home` : pageRef.current),
        r(`home-watch`));
    },
    Pr = () => {
      // 屏保任意键：回到「进屏保前那一页」，并重启 120s 无操作计时
      (resetIdle(),
        r(preScreensaverPage.current && preScreensaverPage.current !== `off`
          ? preScreensaverPage.current
          : `home`));
    },
    Fr = () => {
      window.clearTimeout(ln.current);
      let e = cn.current;
      r(e && e !== `off` ? e : `home`);
    },
    Lr = () =>
      n === `boot`
        ? `boot`
        : n === `alarm-closed`
          ? `closed-feedback`
          : n === `auracast-closed`
            ? `closed-feedback`
            : n === `bluetooth`
            ? `bluetooth-feedback`
            : n === `input-source`
            ? `input-source`
            : n === `mode-overlay`
              ? `eq-overlay`
              : n === `alarm` && A === `view`
                  ? `alarm-view`
                  : n === `alarm` && A === `setting`
                    ? `alarm-setting`
                    : n === `white-noise` && M === `setting`
                      ? `white-noise-setting`
                      : n === `white-noise` && M === `play`
                        ? `white-noise-play`
                        : n === `auracast` && he === `rx-list`
                          ? `auracast-list`
                          : n === `auracast`
                            ? `auracast-feedback`
                            : null,
    Rr = (e, { control: t, gesture: n }) =>
      e
        ? e === `boot`
          ? !1
          : e === `closed-feedback`
            ? !1
            : // 白噪音 / 闹钟 / 蓝牙三键「全局独立」：除开机动画与 2s 关闭反馈整图外，
              // 任何层都按自身功能执行，后进入的菜单优先（已在该菜单再按＝重新进入/切到另一个菜单）。
              [CONTROLS.BLUETOOTH, CONTROLS.EQ_ALARM, CONTROLS.WHITE_NOISE].includes(t)
              ? !0
              : t === CONTROLS.CENTER_SCREEN && [GESTURES.SHORT, GESTURES.DOUBLE, GESTURES.LONG].includes(n)
                ? !0
                : e === `bluetooth-feedback`
                  ? t === CONTROLS.BLUETOOTH && [GESTURES.SHORT, GESTURES.LONG].includes(n)
            : e === `input-source`
              ? // 蓝牙 / 白噪音·闹钟键在圆盘之外，任何手势都按自身功能放行；
                // 方向只认 Auracast=上（圆盘上方）、灯光=下（圆盘下方），播放=确认；上一首/下一首禁用。
                [CONTROLS.BLUETOOTH, CONTROLS.EQ_ALARM, CONTROLS.WHITE_NOISE].includes(t) ||
                (n === GESTURES.SHORT && [CONTROLS.PLAY, CONTROLS.LIGHT, CONTROLS.AURACAST].includes(t))
              : e === `eq-overlay`
                ? [CONTROLS.BLUETOOTH, CONTROLS.EQ_ALARM, CONTROLS.WHITE_NOISE].includes(t) ||
                  (n === GESTURES.SHORT && [CONTROLS.PLAY, CONTROLS.LIGHT, CONTROLS.AURACAST].includes(t))
                : e === `alarm-view`
                  ? // 画面1：上=Auracast、下=灯光，左=关/右=开，点按播放=确认进画面2
                    (t === CONTROLS.EQ_ALARM && [GESTURES.SHORT, GESTURES.DOUBLE, GESTURES.LONG].includes(n)) ||
                      (t === CONTROLS.PLAY && n === GESTURES.LONG) ||
                      (n === GESTURES.SHORT &&
                        [
                          CONTROLS.PLAY,
                          CONTROLS.LIGHT,
                          CONTROLS.AURACAST,
                          CONTROLS.WHITE_NOISE,
                          CONTROLS.PREVIOUS,
                          CONTROLS.NEXT,
                        ].includes(t))
                    : e === `alarm-setting`
                      ? (t === CONTROLS.EQ_ALARM && [GESTURES.SHORT, GESTURES.DOUBLE, GESTURES.LONG].includes(n)) ||
                        (t === CONTROLS.CENTER_SCREEN && [GESTURES.SHORT, GESTURES.DOUBLE, GESTURES.LONG].includes(n)) ||
                        (t === CONTROLS.PLAY && [GESTURES.SHORT, GESTURES.LONG].includes(n)) ||
                        (n === GESTURES.SHORT && [CONTROLS.LIGHT, CONTROLS.AURACAST, CONTROLS.PREVIOUS, CONTROLS.NEXT].includes(t))
                      : e === `white-noise-setting`
                        ? (t === CONTROLS.EQ_ALARM && [GESTURES.SHORT, GESTURES.DOUBLE, GESTURES.LONG].includes(n)) ||
                          (t === CONTROLS.CENTER_SCREEN && [GESTURES.SHORT, GESTURES.DOUBLE, GESTURES.LONG].includes(n)) ||
                          (t === CONTROLS.PLAY && [GESTURES.SHORT, GESTURES.LONG].includes(n)) ||
                          (n === GESTURES.SHORT && [CONTROLS.LIGHT, CONTROLS.AURACAST, CONTROLS.PREVIOUS, CONTROLS.NEXT].includes(t))
                        : e === `white-noise-play`
                        ? (t === CONTROLS.PLAY && [GESTURES.SHORT, GESTURES.LONG].includes(n)) ||
                          (t === CONTROLS.EQ_ALARM && [GESTURES.SHORT, GESTURES.DOUBLE, GESTURES.LONG].includes(n)) ||
                          (t === CONTROLS.LIGHT && [GESTURES.SHORT, GESTURES.LONG].includes(n)) ||
                          (n === GESTURES.SHORT && [CONTROLS.PREVIOUS, CONTROLS.NEXT].includes(t))
                        : e === `auracast-list`
                          ? // Auracast=上、灯光=下（短按）、播放=确认；上一首/下一首禁用；
                            // Auracast 长按保留「退出音响组」逃生口。
                            [CONTROLS.BLUETOOTH, CONTROLS.EQ_ALARM, CONTROLS.WHITE_NOISE].includes(t) ||
                            (n === GESTURES.SHORT && [CONTROLS.PLAY, CONTROLS.LIGHT, CONTROLS.AURACAST].includes(t)) ||
                            (t === CONTROLS.AURACAST && n === GESTURES.LONG)
                          : e === `auracast-feedback`
                            ? he === `rx-joined` && t === CONTROLS.AURACAST && [GESTURES.SHORT, GESTURES.LONG].includes(n)
                              ? !0
                              : t === CONTROLS.AURACAST && n === GESTURES.LONG
                            : !0
        : !0,
    // 任意按键 / 旋钮操作：同时重置 60s 页面计时与 120s 无操作屏保计时，
    // 两个计时器并行独立；Auracast 画面的 60s 也在这里重置。
    Br = () => {
      resetIdle();
      resetAuracastTimeout();
      if (n === `input-source`) {
        Hn(g);
        return;
      }
      if (n === `mode-overlay`) {
        Kn();
        return;
      }
      if (n === `alarm` && A === `view`) {
        qn(TIMEOUT_CT);
        return;
      }
      if (n === `alarm` && A === `setting`) {
        qnAlarm();
        return;
      }
      n === `white-noise` && M === `setting` && nr();
    },
    Wr = () => {
      (P(!0),
        Kt(null),
        window.clearTimeout(vn.current),
        window.clearTimeout(_n.current),
        (_n.current = window.setTimeout(() => {
          (P(!1), (Tn.current = 0));
        }, 2e3)));
    },
    Gr = (e) => {
      (Vt((t) => Math.max(0, Math.min(100, t + e))), Wr());
    },
    Kr = (e, t) => {
      (P(!1),
        window.clearTimeout(_n.current),
        Kt({
          tone: e,
          value: t,
        }),
        window.clearTimeout(vn.current),
        (vn.current = window.setTimeout(() => {
          Kt(null);
        }, 2e3)));
    },
    qr = ({ tone: t, delta: n }) => {
      !e ||
        !TONE_LABELS[t] ||
        Wt((e) => {
          let r = Math.max(-6, Math.min(MAX_, e[t] + n));
          return (
            Kr(t, r),
            {
              ...e,
              [t]: r,
            }
          );
        });
    },
    Jr = () => {
      (D(Date.now() + TIMEOUT_DT),
        window.clearTimeout(yn.current),
        (yn.current = window.setTimeout(() => {
          (D(0), (I.current = 0));
        }, TIMEOUT_DT)));
    },
    Yr = () => {
      // 灯光键点按：关闭态→开启并回到「灯光1」；开启态→循环切换档位；
      // 5 秒调节窗口过期后的首次点按定义为「唤醒」，只重开窗口、不切换档位；
      // 循环到最后一档（N）后再点按 = 关闭灯光。
      if (!se) {
        (ce(!0), ue(LIGHT_LEVELS[0]), Jr());
        return;
      }
      if (me === 0 || Date.now() >= me) {
        Jr();
        return;
      }
      let t = LIGHT_LEVELS.indexOf(le) + 1;
      if (t >= LIGHT_LEVELS.length) {
        (ce(!1), D(0), window.clearTimeout(yn.current), ue(LIGHT_LEVELS[0]));
        return;
      }
      (ce(!0), ue(LIGHT_LEVELS[t]), Jr());
    },
    Xr = (e) => {
      (pe((t) => Math.max(0, Math.min(10, t + e))), Jr());
    },
    Zr = (e) => {
      I.current += e;
      let t = Math.trunc(I.current / 10);
      if (t === 0) {
        Jr();
        return;
      }
      (Xr(t), (I.current -= t * 10));
    },
    Qr = (e) => {
      Tn.current += e / 2.7;
      let t = Math.trunc(Tn.current);
      if (t === 0) {
        Wr();
        return;
      }
      (Gr(t), (Tn.current -= t));
    },
    $r = (e) => {
      if ((Br(), Date.now() < me)) {
        Zr(e);
        return;
      }
      if (n === `mode-overlay`) {
        I.current += e;
        let t = Math.trunc(I.current / 34);
        if (t === 0) {
          Kn();
          return;
        }
        (Ar(t), (I.current -= t * 34));
        return;
      }
      if (n === `input-source`) {
        I.current += e;
        let t = Math.trunc(I.current / 34);
        if (t === 0) {
          Hn(g);
          return;
        }
        (Un(t), (I.current -= t * 34));
        return;
      }
      if (n === `alarm` && A === `view`) {
        // 画面1 旋转表冠：上下移动光标
        alarmCursorMove(e > 0 ? `down` : `up`);
        return;
      }
      if (n === `alarm` && A === `setting`) {
        I.current += e;
        let t = Math.trunc(I.current / 34);
        if (t === 0) {
          qnAlarm();
          return;
        }
        (Qn(t, !0), (I.current -= t * 34));
        return;
      }
      if (n === `white-noise` && M === `setting`) {
        I.current += e;
        let t = Math.trunc(I.current / 34);
        if (t === 0) {
          nr();
          return;
        }
        (or(t), (I.current -= t * 34));
        return;
      }
      if (n === `auracast` && he === `rx-list`) {
        I.current += e;
        let t = Math.trunc(I.current / 34);
        if (t === 0) return;
        (Mr(t), (I.current -= t * 34));
        return;
      }
      Qr(e);
    },
    ei = (t) => {
      if (!(!e || n === `boot`)) {
        if (n === `home`) {
          if (t === `up` || t === `down`) {
            Gr(t === `up` ? 5 : -5);
            return;
          }
          Er(t === `left` ? -1 : 1);
          return;
        }
        if (n === `mode`) {
          if (t === `up` || t === `down`) {
            Gr(t === `up` ? 5 : -5);
            return;
          }
          Dr(t === `left` ? -1 : 1);
          return;
        }
        if (n === `mode-overlay`) {
          // 上 = 上一个模式，下 = 下一个模式（Auracast=上、灯光=下）
          Ar(t === `up` || t === `left` ? -1 : 1);
          return;
        }
        if (n === `input-source`) {
          Un(t === `left` || t === `up` ? -1 : 1);
          return;
        }
        if (n === `alarm` && A === `view`) {
          // 画面1：左＝关闭光标这条，右＝开启光标这条；上/下移动光标
          if (t === `left` || t === `right`) {
            alarmToggleCursor(t === `right`);
            return;
          }
          alarmCursorMove(t === `up` ? `up` : `down`);
          return;
        }
        // 画面2：上下移动光标，左右调节当前字段数值
        if (n === `alarm` && A === `setting`) {
          if (t === `up` || t === `down`) $n(t);
          else Qn(t === `left` ? -1 : 1);
          return;
        }
        if (n === `white-noise` && M === `setting`) {
          $s(t);
          return;
        }
        if (n === `auracast` && he === `rx-list`) {
          Mr(t === `up` || t === `left` ? -1 : 1);
          return;
        }
        if (n === `music` && (t === `left` || t === `right`)) {
          jr(t === `left` ? -1 : 1);
          return;
        }
        if (t === `up` || t === `down`) {
          Gr(t === `up` ? 5 : -5);
          return;
        }
        t === `left` && r(`home`);
      }
    },
    ti = () => {
      if (e) {
        if (n === `home`) {
          if (HOME_CARDS[i].id === `alarm`) {
            Yn();
            return;
          }
          r(HOME_CARDS[i].screen);
          return;
        }
        if (n === `mode`) {
          if (En.id === `night`) {
            (Or(o), r(`home`));
            return;
          }
          (Or(o), r(`home`));
          return;
        }
        if (n === `mode-overlay`) {
          (window.clearTimeout(on.current), r(an.current === `off` ? `home` : an.current));
          return;
        }
        if (n === `input-source`) {
          Vn();
          return;
        }
        if (n === `white-noise` && M === `setting`) {
          // 白噪音编辑页：短按播放键禁用，只有长按才确认并播放
          return;
        }
        if (n === `auracast` && he === `rx-list`) {
          yr();
          return;
        }
        if (n === `white-noise` && M === `play`) {
          Lt((e) => !e);
          return;
        }
        if (n === `music`) {
          if (!On) return;
          Lt((e) => !e);
          return;
        }
        if (n === `alarm` && A === `view`) {
          // 画面1：点按橙色 O = 确认，进入画面2
          Xn();
          return;
        }
        if (n === `alarm` && A === `setting`) {
          // 画面2：点按橙色 O = 保存并返回画面1
          er();
          return;
        }
        r(`home`);
      }
    },
    ni = () => {
      if (!e) return;
      // 播歌严格依赖蓝牙已连接且本次开机已解锁；AUX 默认连接不单独放行。
      if (n === `home` && !canEnterLyrics()) return;
      if (n === `home`) {
        // HM-1-S2（主页播歌态）按播放键：直接暂停 / 恢复，保持歌曲进度、不归零，
        // 也不再用这三个播歌键唤醒到 HM-2 歌词页。
        if (musicActive) {
          Lt((v) => !v);
          return;
        }
        // 未播歌：从头开播，仍停留在基础页
        (zt(0), Lt(!0), setMusicActive(!0));
        return;
      }
      if (n === `music`) {
        // 已在 HM-2：正常暂停 / 恢复，绝不重置歌曲进度
        Lt((v) => !v);
        return;
      }
      if (n === `white-noise` && M === `play`) {
        Lt((v) => !v);
        return;
      }
    },
    ri = () =>
      n === `input-source` ||
      n === `mode-overlay` ||
      (n === `auracast` && he === `rx-list`) ||
      (n === `alarm` && A === `setting`) ||
      (n === `white-noise` && M === `setting`),
    ii = ({ control: t, gesture: i }) => {
      // 开机动画（boot）期间锁定全部按键手势，动画结束进入主页后才可操作
      if (n === `boot`) return;
      if (n === `home-watch`) {
        // 屏保下「任意键」结束屏保，唯独短按电源键例外：
        // 它保留全局息屏/唤醒语义，不当作退出屏保的按键。
        if (t === CONTROLS.POWER && i === GESTURES.SHORT) {
          Fn();
          return;
        }
        Pr();
        return;
      }
      if (t === CONTROLS.POWER && i === GESTURES.SHORT) {
        Fn();
        return;
      }
      if (t === CONTROLS.POWER && i === GESTURES.LONG) {
        In();
        return;
      }
      if (
        e &&
        (Br(),
        Rr(Lr(), {
          control: t,
          gesture: i,
        }))
      ) {
        // 【置顶规则】白噪音 / 闹钟 / 蓝牙三键全局独立，后进入的菜单优先。
        // 统一放在所有页面分支之前：三键的任何手势都按自身功能执行，
        // 不会被所在页面的「上/下/左/右」或「非点按直接 return」提前吞掉。
        // 例外仍保持原有语义：开机动画与 2s「已关闭」整图页在 Rr() 处已全锁；
        // 白噪音播放时长按闹钟键＝停止播放（页面既有语义）。
        if (
          [CONTROLS.BLUETOOTH, CONTROLS.EQ_ALARM, CONTROLS.WHITE_NOISE].includes(t)
        ) {
          if (t === CONTROLS.BLUETOOTH) {
            if (i === GESTURES.SHORT) zn();
            else if (i === GESTURES.DOUBLE) Wn();
            else if (i === GESTURES.LONG) Bn();
            return;
          }
          if (i === GESTURES.SHORT) {
            // 已在白噪音编辑页 → 点按切回闹钟编辑（沿用当前开关态）；
            // 其余任何页面（含闹钟画面1/画面2、蓝牙页、播歌页）→ 进白噪音编辑。
            if (n === `white-noise` && M === `setting`) Xn(!1);
            else rr();
            return;
          }
          if (i === GESTURES.DOUBLE) {
            // 双击闹钟键：任何页面一律进画面1 闹钟列表
            Yn();
            return;
          }
          if (i === GESTURES.LONG) {
            if (n === `white-noise` && M === `play`) {
              dr();
              return;
            }
            // 长按闹钟键＝清空全部闹钟（已开启时给 2s 反馈）
            if (alarms.some((item) => item.enabled)) alarmClearFeedback();
            else qn(TIMEOUT_CT);
            return;
          }
          return;
        }
        // 返回键两手势（互换后位于右侧竖排下键，手势定义不变；双击已取消）
        // · 长按：手动进屏保（任意键回「进屏保前那一页」）
        // · 点按：不保存直接退出、逐级返回上一级；播歌态下「主页」有两屏，
        //   连续点按即在这两屏之间循环：歌词页(HM-2) ↔ 基础页(HM-1-S2)
        if (t === CONTROLS.CENTER_SCREEN) {
          if (i === GESTURES.LONG) {
            Nr();
            return;
          }
          if (i === GESTURES.SHORT) {
            // 播歌态两屏循环：只是「换一屏看」，保留进度与播放/暂停状态，不归零、不重播。
            if (n === `music`) {
              (setMusicActive(!0), r(`home`));
              return;
            }
            if (n === `home` && musicActive) {
              r(`music`);
              return;
            }
            if (n === `home`) return;
            // 白噪音：播放 -> 编辑 -> 主页 -> 停止 的逐级返回链
            if (n === `white-noise`) {
              dr();
              return;
            }
            // 各设置页：不保存直接退出（闹钟、BL-5、模式浮层、RX-2）
            if (n === `alarm` && A === `setting`) {
              alarmCancel();
              return;
            }
            if (n === `alarm`) {
              Jn();
              return;
            }
            if (n === `input-source`) {
              inputCancel();
              return;
            }
            if (n === `mode-overlay`) {
              modeCancel();
              return;
            }
            if (n === `auracast`) {
              auracastBack();
              return;
            }
            if (n === `bluetooth`) {
              (window.clearTimeout(Qt.current), window.clearTimeout($t.current), w(null));
              r(Zt.current && Zt.current !== `off` ? Zt.current : `home`);
              return;
            }
            ti();
            return;
          }
        }
        // 环形菜单（闹钟 / 白噪音编辑）：遥控器式就近移动，方向键只移光标、绝不改值。
        // 按物理坐标分工：上方 = Auracast 键 = 上，下方 = 灯光键 = 下；
        // 左 = 上一首、右 = 下一首；返回键不再作为下方向键。
        if (
          i === GESTURES.SHORT &&
          ((n === `alarm` && A === `setting`) || (n === `white-noise` && M === `setting`))
        ) {
          let a =
            t === CONTROLS.AURACAST ? `up`
              : t === CONTROLS.LIGHT ? `down`
                : t === CONTROLS.PREVIOUS ? `left`
                  : t === CONTROLS.NEXT ? `right` : null;
          if (a) {
            ei(a);
            return;
          }
          // 画面2：点按橙色 O（播放键）= 保存并返回画面1
          if (t === CONTROLS.PLAY) {
            if (n === `alarm` && A === `setting`) er();
            return;
          }
          if (t === CONTROLS.CENTER_SCREEN) return;
        }
        // 编辑页里：Auracast 短按在上方已作「上」，长按/双击在本层屏蔽。
        if ((n === `alarm` && A === `setting`) || (n === `white-noise` && M === `setting`)) {
          if (t === CONTROLS.AURACAST) return;
        }
        // Rx-2 组选择：上方 Auracast = 上、下方灯光 = 下（短按）、播放 = 确认；
        // 上一首/下一首禁用；Auracast 长按保留「退出音响组」逃生口，双击屏蔽。
        if (n === `auracast` && he === `rx-list`) {
          if (i === GESTURES.SHORT) {
            if (t === CONTROLS.AURACAST) {
              Mr(-1);
              return;
            }
            if (t === CONTROLS.LIGHT) {
              Mr(1);
              return;
            }
            if (t === CONTROLS.PREVIOUS || t === CONTROLS.NEXT) return;
          } else if (t === CONTROLS.AURACAST && i === GESTURES.DOUBLE) {
            return;
          }
        }
        // 切歌：music 页直接切；HM-1-S2（home 播歌态）也直接切，播歌栏同步变化，
        // 不再唤醒回 HM-2 歌词页。两首都从 0 开始播、进度归零，并带一次简易淡入效果。
        // Rx-2 选组页的上一首/下一首是「游标选子项」，不能当切歌处理，交给下方 ri() 分派。
        if (
          i === GESTURES.SHORT &&
          (t === CONTROLS.PREVIOUS || t === CONTROLS.NEXT) &&
          !(n === `auracast` && he === `rx-list`) &&
          // 闹钟页的上一首/下一首是「左＝关 / 右＝开」，不能被切歌逻辑提前吞掉
          n !== `alarm`
        ) {
          if (!canEnterLyrics()) return;
          if (n === `music`) {
            switchTrack(t === CONTROLS.PREVIOUS ? -1 : 1);
            return;
          }
          if (n === `home`) {
            if (musicActive) switchTrack(t === CONTROLS.PREVIOUS ? -1 : 1);
            else (zt(0), Lt(!0), setMusicActive(!0));
            return;
          }
        }
        if (n === `white-noise` && M === `play` && i === GESTURES.LONG && (t === CONTROLS.PLAY || t === CONTROLS.EQ_ALARM)) {
          dr();
          return;
        }
        if (n === `white-noise` && M === `play`) {
          if (t === CONTROLS.LIGHT && i === GESTURES.SHORT) {
            Yr();
            return;
          }
          if (t === CONTROLS.LIGHT && i === GESTURES.LONG) {
            (ce(!1), D(0), window.clearTimeout(yn.current));
            return;
          }
          if (t === CONTROLS.PREVIOUS && i === GESTURES.SHORT) {
            ar(-1);
            return;
          }
          if (t === CONTROLS.NEXT && i === GESTURES.SHORT) {
            ar(1);
            return;
          }
        }
        if (n === `input-source`) {
          // 按物理坐标分工：上方 Auracast = 上移、下方灯光 = 下移、播放 = 确认。
          // 上一首 / 下一首 不是方向键，本层一律禁用（不再借用成上下）。
          if (t === CONTROLS.PLAY && i === GESTURES.SHORT) {
            Vn();
            return;
          }
          if (i === GESTURES.SHORT) {
            if (t === CONTROLS.AURACAST) {
              Un(-1);
              return;
            }
            if (t === CONTROLS.LIGHT) {
              Un(1);
              return;
            }
            if (t === CONTROLS.PREVIOUS || t === CONTROLS.NEXT) return;
          } else if (t === CONTROLS.AURACAST) {
            // 本层 Auracast 短按已作「上」，长按/双击一并屏蔽，避免中途跳去配对
            return;
          }
          // 蓝牙键、白噪音/闹钟键在圆盘之外：不拦，交给下面按自身功能分发
          // （后进入的菜单优先：本层按白噪音键直接进白噪音编辑）
        }
        if (n === `mode-overlay`) {
          // 与音源 overlay 同一套规则：上方 Auracast = 上移、下方灯光 = 下移（短按）、
          // 播放 = 确认；上一首/下一首禁用；蓝牙与白噪音/闹钟键放行到自身功能。
          if (i === GESTURES.SHORT) {
            if (t === CONTROLS.PLAY) {
              ti();
              return;
            }
            if (t === CONTROLS.AURACAST) {
              Ar(-1);
              return;
            }
            if (t === CONTROLS.LIGHT) {
              Ar(1);
              return;
            }
            if (t === CONTROLS.PREVIOUS || t === CONTROLS.NEXT) return;
          } else if (t === CONTROLS.AURACAST) {
            // 短按已作「上」，长按/双击在本层屏蔽
            return;
          }
        }
        // 画面1（闹钟列表）：上/下移动光标（Auracast=上、灯光=下，循环），
        // 点按橙色 O（播放键）= 确认并进入画面2 编辑当前光标那条。
        if (n === `alarm` && A === `view`) {
          if (t === CONTROLS.PLAY && i === GESTURES.LONG) {
            Jn();
            return;
          }
          if (i !== GESTURES.SHORT) return;
          if (t === CONTROLS.PREVIOUS) {
            // 左＝关闭光标这条
            alarmToggleCursor(!1);
            return;
          }
          if (t === CONTROLS.NEXT) {
            // 右＝开启光标这条
            alarmToggleCursor(!0);
            return;
          }
          if (t === CONTROLS.AURACAST) {
            alarmCursorMove(`up`);
            return;
          }
          if (t === CONTROLS.LIGHT) {
            alarmCursorMove(`down`);
            return;
          }
          if (t === CONTROLS.PLAY) {
            Xn();
            return;
          }
          return;
        }
        // 返回键三种手势已在上方统一分发；此处保留设置类页面的方向键分支（下方 ri() 判断）
        if (t === CONTROLS.AURACAST && i === GESTURES.SHORT) {
          if (O === `tws` || he === `tws-pairing` || he === `tws-connected`) return;
          if (ye) {
            pr();
            return;
          }
          if (we && n === `auracast` && he === `rx-joined`) {
            fr(`rx`);
            return;
          }
          if (we) {
            vr();
            return;
          }
          if (Se) {
            mr();
            return;
          }
          fr(`tx`);
          return;
        }
        if (t === CONTROLS.AURACAST && i === GESTURES.DOUBLE) {
          if (ye) {
            pr();
            return;
          }
          if (we) {
            vr();
            return;
          }
          if (Se) {
            mr();
            return;
          }
          fr(`tws`);
          return;
        }
        if (t === CONTROLS.AURACAST && i === GESTURES.LONG) {
          // 任一成功态（TWS 配对成功 / Rx 已加入 / Tx 已建组）长按 = 清空：
          // 走统一的 2s「功能已关闭」反馈，结束后两种小标都不再显示。
          if (ye || we || Se) {
            auracastClearFeedback();
            return;
          }
          if (O !== `off`) {
            hr();
            return;
          }
          fr(`rx`);
          return;
        }
        if (i === GESTURES.SHORT && ri()) {
          // 编辑菜单的方向键 / 确认已在上方统一分派；这里只处理其余设置类页面
          if (t === CONTROLS.PLAY) {
            ti();
            return;
          }
          if (t === CONTROLS.LIGHT) {
            ei(`up`);
            return;
          }
          if (t === CONTROLS.PREVIOUS) {
            ei(`left`);
            return;
          }
          if (t === CONTROLS.NEXT) {
            ei(`right`);
            return;
          }
        }
        if (t === CONTROLS.PLAY && i === GESTURES.LONG) {
          if (n === `alarm` && A === `setting`) {
            er(!0);
            return;
          }
          if (n === `white-noise` && M === `setting`) {
            cr();
            return;
          }
        }
        if (t === CONTROLS.LIGHT && i === GESTURES.SHORT) {
          Yr();
          return;
        }
        if (t === CONTROLS.LIGHT && i === GESTURES.LONG) {
          (ce(!1), D(0), window.clearTimeout(yn.current));
          return;
        }
        if (t === CONTROLS.PLAY && i === GESTURES.SHORT) {
          ni();
          return;
        }
        if (t === CONTROLS.PREVIOUS && i === GESTURES.SHORT) {
          if (!canEnterLyrics()) return;
          (zt(0), Lt(!0), setMusicActive(!0), r(`music`));
          return;
        }
        if (t === CONTROLS.NEXT && i === GESTURES.SHORT) {
          if (!canEnterLyrics()) return;
          (zt(0), Lt(!0), setMusicActive(!0), r(`music`));
          return;
        }
        if (t === CONTROLS.WHITE_NOISE && i === GESTURES.SHORT) {
          rr();
          return;
        }
        if (t === CONTROLS.WHITE_NOISE && i === GESTURES.LONG) {
          if (M === `play`) {
            dr();
            return;
          }
          ur();
        }
      }
    },
    ai = (e, t) => {
      let n = e - t;
      return (n > 180 && (n -= 360), n < -180 && (n += 360), n);
    },
    oi = (e, t) => {
      let n = t.getBoundingClientRect(),
        r = n.left + n.width / 2,
        i = n.top + n.height / 2;
      return Math.atan2(e.clientY - i, e.clientX - r) * (180 / Math.PI) + 90;
    },
    si = (e, t = !1, n = e.currentTarget) => {
      // 开机动画期间旋钮整体锁定：不调音量、不调数值
      if (pageRef.current === `boot`) return;
      let r = oi(e, n);
      if (t && Cn.current !== void 0) {
        let e = ai(r, Cn.current);
        // 所有设置页：大旋钮只用于轮动 / 调数值，禁用调音量（即使音量浮层还亮着）
        (Br(), Date.now() < me ? Zr(e) : ri() ? $r(e) : Ht ? Qr(e) : $r(e));
      }
      ((Cn.current = r), Jt(Math.round(r)));
    },
    ci = () => {
      r(`home`);
    },
    li = () => {
      if (!e || n === `off`) return <StandbyScreen screenOff={!e} />;
      if (n === `boot`) return <BootLogo onComplete={ci} />;
      // 蓝牙关闭反馈改用 BL-4 整图（含「蓝牙已关闭」文案），2s 后由 Rn() 自动返回
      if (n === `bluetooth` && kn === `off`) return <ClosedFeedbackScreen kind="bluetooth" />;
      if (n === `alarm-closed`) return <ClosedFeedbackScreen kind="alarm" />;
      if (n === `auracast-closed`) return <ClosedFeedbackScreen kind="auracast" />;
      if (n === `bluetooth`) return <BluetoothScreen status={kn} theme={u} />;
      if (n === `input-source`)
        return (
          <InputSourceScreen
            selectedSource={g}
            isBluetoothConnected={Dn}
            isAuxConnected={x}
            isUsbConnected={!1}
          />
        );
      if (n === `mode`) return <ModeScreen {...Mn} />;
      if (n === `mode-overlay`) return <ModeScreen {...Mn} variant="overlay" />;
      if (n === `home-watch`)
        return (
          <div
            className="home-watch-background-screen"
            style={{
              backgroundImage: backgroundUrl(`${u}_home-watch-clean`),
              backgroundSize: `cover`,
              backgroundPosition: `center`,
              backgroundRepeat: `no-repeat`,
              "--home-watch-background": `url(${backgroundUrl(`${u}_home-watch-clean`)})`,
            }}
            aria-label="屏保表盘"
          >
            <img
              className="screen-background-layer watch-background-layer"
              src={backgroundUrl(`${u}_home-watch-clean`)}
              alt=""
              aria-hidden="true"
            />
            {/* 星空屏保指针：直接使用用户按层打包的原始指针素材，样式与中心点均不改动；
                只有秒针绕同一中心每秒跳一格，60s 一圈。 */}
            <div className="watch-hands" aria-label="模拟时钟指针">
              <img
                className="watch-hand watch-hour-hand"
                src={backgroundUrl(`clock-hour`)}
                alt=""
                aria-hidden="true"
              />
              <img
                className="watch-hand watch-minute-hand"
                src={backgroundUrl(`clock-minute`)}
                alt=""
                aria-hidden="true"
              />
              <img
                className="watch-hand watch-second-hand"
                src={backgroundUrl(`clock-second`)}
                alt=""
                aria-hidden="true"
              />
              <img
                className="watch-hand watch-center-cap"
                src={backgroundUrl(`clock-center`)}
                alt=""
                aria-hidden="true"
              />
            </div>
          </div>
        );
      if (n === `alarm`)
        return A === `setting` ? (
          <AlarmEditScreen
            value={We}
            field={Ke}
            volume={typeof We.volume === `number` ? We.volume : 30}
          />
        ) : (
          <AlarmListScreen alarms={alarms} cursor={alarmCursor} />
        );
      if (n === `music`)
        return <MusicScreenSwitcher isPlaying={It} theme={u} trackIndex={trackIndex} progressSec={Rt} />;
      if (n === `white-noise`) {
        let e =
          M === `setting`
            ? it
            : {
                durationHour: Je,
                durationMinute: Ze,
                brightness: $e,
                sound: et,
              };
        return (
          <WhiteNoiseScreen
            durationHour={e.durationHour}
            durationMinute={e.durationMinute}
            brightness={e.brightness}
            sound={e.sound}
            mode={M}
            remainingSeconds={ct}
            selectedField={ot}
            theme={u}
          />
        );
      }
      return n === `auracast` ? (
        <AuracastScreen mode={O} status={he} rxGroups={RX_GROUP_NAMES} selectedRxIndex={De} joinedGroup={rxJoinedGroup} theme={u} />
      ) : (
        <HomeWatchScreen {...Mn} />
      );
    },
    ui = () =>
      !e || !Ht ? null : (
        <div
          className="volume-overlay"
          aria-label={`音量 ${Bt}`}
          style={{
            "--volume-progress": `${Bt * 0.75}`,
            backgroundImage: `url(${backgroundUrl(`${u}_background`)})`,
          }}
        >
          {[
            <svg className="volume-ring" viewBox="0 0 480 480" aria-hidden="true">
              {[
                <circle className="volume-ring-track" cx="240" cy="240" r="200" pathLength="100" />,
                Bt > 0 && (
                  <circle className="volume-ring-progress" cx="240" cy="240" r="200" pathLength="100" />
                ),
              ]}
            </svg>,
            <div className="volume-readout">
              {[<span className="volume-value">{Bt}</span>, <span className="volume-label">音量</span>]}
            </div>,
          ]}
        </div>
      ),
    // 画面2「铃声预览」环节旋转表冠：显示该闹钟自己的铃声音量（0-100），
    // 与系统音量浮层同一套操作/视觉逻辑，只把文字换成「设置音量」，2s 无操作自动收起。
    alarmVolumeOverlay = () => {
      if (!e || n !== `alarm` || A !== `setting` || !alarmVolumeShown) return null;
      let vol = typeof We.volume === `number` ? We.volume : 30;
      return (
        <div
          className="volume-overlay"
          aria-label={`设置音量 ${vol}`}
          style={{
            "--volume-progress": `${vol * 0.75}`,
            backgroundImage: `url(${backgroundUrl(`${u}_background`)})`,
          }}
        >
          {[
            <svg className="volume-ring" viewBox="0 0 480 480" aria-hidden="true">
              {[
                <circle className="volume-ring-track" cx="240" cy="240" r="200" pathLength="100" />,
                vol > 0 && (
                  <circle className="volume-ring-progress" cx="240" cy="240" r="200" pathLength="100" />
                ),
              ]}
            </svg>,
            <div className="volume-readout">
              {[<span className="volume-value">{vol}</span>, <span className="volume-label">设置音量</span>]}
            </div>,
          ]}
        </div>
      );
    },
    di = () => {
      if (!e || !Gt) return null;
      // 新版 OV-2 / OV-3：纯黑→棕渐变底 + 数值 + 「低音/高音」，已去掉灯光相关环形图案；
      // 2 秒无操作自动返回由 Kr() 的定时器负责，数值随小旋钮实时变化。
      let t = TONE_LABELS[Gt.tone],
        n = Math.max(-6, Math.min(MAX_, Gt.value)),
        a = n > 0 ? `+${n}` : `${n}`;
      return (
        <div
          className="volume-overlay tone-overlay"
          aria-label={`${t} ${a}`}
          style={{ backgroundImage: `url(${backgroundUrl(`b_tone-overlay`)})` }}
        >
          <div className="volume-readout">
            {[<span className="volume-value">{a}</span>, <span className="volume-label">{t}</span>]}
          </div>
        </div>
      );
    },
    fi = Bt * 2.7;
  return (
    <main className="demo-shell">
      {[
        <section
          className={`speaker-wrap light-${An} ${c ? `display-dimmed` : ``}`}
          style={{
            "--dial-rotation": `${qt}deg`,
            "--volume-light-sweep": `${fi}deg`,
            "--light-brightness": `${Math.min(1.15, 0.25 + de * 0.09)}`,
            ...ringAnimationStyle(),
          }}
          aria-label="可旋转外圈旋钮"
          onPointerDown={(t) => {
            if (t.target.closest(`.center-screen-button`)) {
              e &&
                (wn.current = {
                  pointerId: t.pointerId,
                  startX: t.clientX,
                  startY: t.clientY,
                  startAngle: oi(t, t.currentTarget),
                });
              return;
            }
            e &&
              (Xt(!0),
              (I.current = 0),
              (Tn.current = 0),
              t.currentTarget.setPointerCapture(t.pointerId),
              si(t));
          }}
          onPointerMove={(e) => {
            let t = wn.current;
            if (!Yt && t?.pointerId === e.pointerId) {
              let n = e.clientX - t.startX,
                r = e.clientY - t.startY;
              Math.hypot(n, r) > 10 &&
                (Xt(!0),
                (I.current = 0),
                (Tn.current = 0),
                (Cn.current = t.startAngle),
                e.currentTarget.setPointerCapture(e.pointerId),
                si(e, !0));
            }
            Yt && si(e, !0);
          }}
          onPointerUp={() => {
            (Xt(!1), (wn.current = null), (Cn.current = void 0), (I.current = 0), (Tn.current = 0));
          }}
          onPointerCancel={() => {
            (Xt(!1), (wn.current = null), (Cn.current = void 0), (I.current = 0), (Tn.current = 0));
          }}
          onWheel={(t) => {
            // 开机动画期间锁定大旋钮滚动，避免开机过程误调音量 / 数值
            e &&
              n !== `boot` &&
              (Br(),
              t.preventDefault(),
              Date.now() < me
                ? Zr(t.deltaY * 0.6)
                : ri()
                  ? $r(t.deltaY * 0.6)
                  : Ht
                    ? Qr(t.deltaY * -0.6)
                    : $r(t.deltaY * 0.6),
              Jt((e) => Math.round(e + t.deltaY * 0.18)));
          }}
        >
          {[
            <div className="dial-ring" aria-hidden="true" />,
            <div className="dial-light-strip" aria-hidden="true" />,
            <div className="speaker-screen">
              {
                <CenterScreenButton disabled={!e || n === `off`}>
                  {[li(), ui(), di(), alarmVolumeOverlay()]}
                </CenterScreenButton>
              }
            </div>,
          ]}
        </section>,
        <HardwarePanel
          powered={e}
          activeControl={jn}
          disabled={n === `boot`}
          inputSource={m}
          eqPreset={En.label}
          auracastMode={AURACAST_MODES.includes(O) ? O.toUpperCase() : `OFF`}
          lightEnabled={se}
          isPlaying={It}
          onControlGesture={ii}
          onToneChange={qr}
          toneValues={Ut}
        />,
      ]}
    </main>
  );
}

export default App;
