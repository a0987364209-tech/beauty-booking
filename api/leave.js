const LEAVE_DAYS = ["2026-12-05","2026-12-06","2026-12-12","2026-12-13","2026-12-14","2026-12-20","2026-12-25","2026-12-26","2026-12-27"];

module.exports = (req, res) => {
  if (req.query.token !== "24a447df15a2b6e0d5e66af7") {
    return res.status(404).end();
  }
  const fmt = (d) => d.replace(/-/g, "");
  const next = (d) => {
    const t = new Date(d + "T00:00:00Z");
    t.setUTCDate(t.getUTCDate() + 1);
    return t.toISOString().slice(0, 10).replace(/-/g, "");
  };
  let ics = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Leave//ZH-TW\r\nX-WR-CALNAME:X休假\r\n";
  for (const d of LEAVE_DAYS) {
    ics += "BEGIN:VEVENT\r\nUID:leave-" + fmt(d) + "@beauty-booking\r\nDTSTART;VALUE=DATE:" + fmt(d) + "\r\nDTEND;VALUE=DATE:" + next(d) + "\r\nSUMMARY:X休假\r\nEND:VEVENT\r\n";
  }
  ics += "END:VCALENDAR\r\n";
  res.setHeader("Content-Type", "text/calendar; charset=utf-8");
  res.status(200).send(ics);
};
