export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const serial = searchParams.get("serial");

  if (!serial) {
    return Response.json({ error: "No serial number provided." }, { status: 400 });
  }

  const s = serial.trim().toUpperCase();
  const len = s.length;

  // Year mapping
  const YEAR_CODE_MAP = {
    A: 1991, B: 1992, C: 1993, D: 1994, E: 1995,
    F: 1996, G: 1997, H: 1998, I: 1999, J: 2000,
    K: 2001, L: 2002, M: 2003, P: 2004, R: 2005,
    S: 2006, T: 2007, U: 2008, W: 2009, X: 1990,
    Y: 2010, "1": 2011, "2": 2012, "3": 2013,
    "4": 2014, "5": 2015, "6": 2016, "7": 2017,
    "8": 2018, "9": 2019
  };

  let yearCode, week;
  
  if (len === 9) {
    // Classic Whirlpool 9-character serial
    yearCode = s[1];
    week = parseInt(s.substring(2, 4), 10);
  } else if (len === 10) {
    // Modern Whirlpool 10-character serial
    yearCode = s[2];
    week = parseInt(s.substring(3, 5), 10);

    // Special handling for weeks > 53 (Cabrio / newer appliances)
    if (week > 53) week -= 50;
  } else {
    return Response.json({ error: "Unsupported serial length." }, { status: 400 });
  }

  const year = YEAR_CODE_MAP[yearCode];
  if (!year) return Response.json({ error: `Unknown year code: ${yearCode}` }, { status: 400 });

  if (isNaN(week) || week < 1 || week > 53) {
    return Response.json({ error: "Invalid week digits." }, { status: 400 });
  }

  return Response.json({
    serial,
    message: `Manufactured Week ${week} of ${year}`,
  });
}
