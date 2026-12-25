const LEAVE_DAYS = ["2026-12-25","2026-12-26","2026-12-27","2027-01-03","2027-01-04","2027-01-05","2027-01-09","2027-01-10","2027-01-16","2027-01-17","2027-01-23","2027-01-24","2027-01-30","2027-01-31"];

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
