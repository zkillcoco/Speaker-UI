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
// —— 画面1：闹钟列表（固定 3 条，光标灰色底色，上下循环）——
function AlarmListScreen({ alarms: e, cursor: t }) {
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
      <div className="alarm-clock">16:00</div>
    </div>
  );
}
// —— 画面2：闹钟编辑（小时 → 分钟 → 重复 → 铃声；铃声环节表冠调音量）——
function AlarmEditScreen({ value: e, field: t, volume: n }) {
  let hourPrev = (e.hour + 23) % 24,
    hourNext = (e.hour + 1) % 24,
    minutePrev = (e.minute + 55) % 60,
    minuteNext = (e.minute + 5) % 60;
  return (
    <div className="alarm-edit-screen" aria-label="闹钟编辑">
      <AlarmHeader confirmIcon="check" />
      <div className="alarm-time-block">
        {[
          <div className={`alarm-wheel is-hour ${t === `hour` ? `is-focus` : ``}`}>
            {[
              <span className="alarm-wheel-arrow is-prev">{`◀`}</span>,
              <span className="alarm-wheel-num is-prev">{alarmPad(hourPrev)}</span>,
              <span className="alarm-wheel-num is-cur">
                {alarmPad(e.hour)}
                <em>时</em>
              </span>,
              <span className="alarm-wheel-num is-next">{alarmPad(hourNext)}</span>,
              <span className="alarm-wheel-arrow is-next">{`▶`}</span>,
            ]}
          </div>,
          <div className={`alarm-wheel is-minute ${t === `minute` ? `is-focus` : ``}`}>
            {[
              <span className="alarm-wheel-num is-prev">{alarmPad(minutePrev)}</span>,
              <span className="alarm-wheel-num is-cur">
                {alarmPad(e.minute)}
                <em>分</em>
              </span>,
              <span className="alarm-wheel-num is-next">{alarmPad(minuteNext)}</span>,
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
              <svg className="alarm-volume-icon is-quiet" viewBox="0 0 24 24" aria-hidden="true">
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
      </div>
      <div className="alarm-clock">16:00</div>
    </div>
  );
}
