export const TRIP_DAYS = [
  {
    id: "day-1",
    dayNumber: 1,
    shortLabel: "Fri 22",
    cityShort: "Vienna",
    dateISO: "2027-01-22",
    fullTitle: "Friday, 22 Jan · Vienna",
    subtitle: "Arrival, Supermarket Stock-Up, Schönbrunn Sunset, Wiener Eistraum, Sauna & Netflix",
    theme: "vienna"
  },
  {
    id: "day-2",
    dayNumber: 2,
    shortLabel: "Sat 23",
    cityShort: "Vienna",
    dateISO: "2027-01-23",
    fullTitle: "Saturday, 23 Jan · Vienna",
    subtitle: "Palace Gardens or Interiors, Quick Lunch, Imperial Museum, Kaffeehaus & Sauna",
    theme: "vienna"
  },
  {
    id: "day-3",
    dayNumber: 3,
    shortLabel: "Sun 24",
    cityShort: "VIE → PRG",
    dateISO: "2027-01-24",
    fullTitle: "Sunday, 24 Jan · Vienna → Prague",
    subtitle: "Direct Train, Castle-View Check-In, Vyšehrad Sunset, Nighttime Old Town & 26th-Floor Pool",
    theme: "prague"
  },
  {
    id: "day-4",
    dayNumber: 4,
    shortLabel: "Mon 25",
    cityShort: "Prague",
    dateISO: "2027-01-25",
    fullTitle: "Monday, 25 Jan · Prague & Departures",
    subtitle: "Morning Panoramic Pool, Prague Castle, Czech Lunch & Tank Pilsner, Clock Tower & Airport",
    theme: "prague"
  }
];

export const ACTIVITIES = [
  // ================= DAY 1: FRIDAY 22 JAN (VIENNA) =================
  {
    id: "d1-arrival",
    dayIndex: 0,
    dateISO: "2027-01-22",
    start: "13:15",
    end: "14:40",
    displayTime: "13:15 – 14:40",
    city: "Vienna",
    title: "Vienna Airport (VIE) → Hotel",
    summary:
      "Clear passport control (no checked-bag wait) and ride into Vienna to Grand Hotel Palace Schönbrunn. Earlier Schengen arrival (10:55) is best heading straight to the hotel rather than waiting 2.5h landside—drop bags at reception, grab lunch, and optionally do the 4-min SPAR run early.",
    note:
      "Rail works alert (Sep 2026 – Oct 2027): Inner S7 trunk line is closed. Take ÖBB Railjet from VIE to Wien Meidling (~25 min) + U6 (2 stops to Längenfeldgasse, cross-platform) + U4 Schönbrunn, or to Wien Hbf (~15 min) + U1 (Karlsplatz) + U4 (~50 min total). Buy passes on each person's own phone: 2 × 24h WienMobil passes + ÖBB airport outer-zone leg—activate Pass 1 today and schedule Pass 2 for Sat ~13:45/17:45, NOT immediately! (Or use 1 × 24h pass Fri + 2 digital single tickets Sat eve/Sun am.)",
    routes: [
      {
        label: "Transit Route (VIE → Hotel)",
        mode: "transit",
        url: "https://www.google.com/maps/dir/?api=1&origin=Vienna+International+Airport%2C+1300+Schwechat&destination=Grand+Hotel+Palace+Sch%C3%B6nbrunn%2C+Wien&travelmode=transit"
      }
    ],
    places: [
      {
        name: "Vienna Airport (VIE)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Vienna+International+Airport%2C+1300+Schwechat"
      },
      {
        name: "Grand Hotel Palace Schönbrunn",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Grand+Hotel+Palace+Sch%C3%B6nbrunn%2C+Wien"
      },
      {
        name: "WienMobil Tickets",
        kind: "info",
        url: "https://www.wienerlinien.at/web/wl-en/tickets"
      },
      {
        name: "ÖBB Ticket Shop",
        kind: "info",
        url: "https://shop.oebbtickets.at/en/ticket"
      }
    ]
  },
  {
    id: "d1-checkin-spar",
    dayIndex: 0,
    dateISO: "2027-01-22",
    start: "14:45",
    end: "15:35",
    displayTime: "14:45 – 15:35",
    city: "Vienna",
    title: "Check-In (15:00) & Supermarket Drinks Run",
    summary:
      "Check in at Grand Hotel Palace Schönbrunn (Schlossallee 8), then walk 4 minutes to SPAR to grab Austrian wine (Grüner Veltliner / Zweigelt), local beer (Stiegl, Ottakringer, Gösser), and snacks for both Vienna nights to chill in the room fridge (already done if the earlier arrival stocked up!).",
    note:
      "Stock up now: regular Vienna supermarkets close Fri ~19:30, Sat 18:00 sharp, and all day Sunday! Confirm Sunday breakfast end time (10:30 vs. 11:00) at reception; borrow wine glasses & a corkscrew from the Lobby Bar if needed.",
    routes: [
      {
        label: "Walking Route (Hotel → SPAR)",
        mode: "walking",
        url: "https://www.google.com/maps/dir/?api=1&origin=Grand+Hotel+Palace+Sch%C3%B6nbrunn%2C+Wien&destination=SPAR%2C+Linzer+Stra%C3%9Fe+30%2C+1140+Wien&travelmode=walking"
      }
    ],
    places: [
      {
        name: "Grand Hotel Palace Schönbrunn",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Grand+Hotel+Palace+Sch%C3%B6nbrunn%2C+Wien"
      },
      {
        name: "SPAR (Linzer Str. 30)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=SPAR%2C+Linzer+Stra%C3%9Fe+30%2C+1140+Wien"
      },
      {
        name: "SPAR (Mariahilfer Str. 176)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=SPAR%2C+Mariahilfer+Stra%C3%9Fe+176%2C+1150+Wien"
      }
    ]
  },
  {
    id: "d1-schoenbrunn-sunset",
    dayIndex: 0,
    dateISO: "2027-01-22",
    start: "15:35",
    end: "16:40",
    displayTime: "15:35 – 16:40",
    city: "Vienna",
    title: "Golden-Hour Walk at Schönbrunn Park",
    summary:
      "Stroll the baroque grounds of Schönbrunn Palace Park and walk up to the ground terrace in front of the Gloriette colonnade for sunset (~16:40 CET) over the palace and Vienna skyline, exiting down at Schönbrunn U4.",
    note: "~3.4 km / 45–50 min round-trip loop; park gates close at 17:30 in January. Gloriette rooftop terrace is closed Nov–Mar, and steep hill paths may close if icy. (If your Friday flight is delayed past sunset, skip today and walk the park Saturday morning!)",
    routes: [
      {
        label: "Walking Loop (Hotel → Palace → Gloriette → U4)",
        mode: "walking",
        url: "https://www.google.com/maps/dir/?api=1&origin=Grand+Hotel+Palace+Sch%C3%B6nbrunn%2C+Wien&waypoints=Sch%C3%B6nbrunn+Palace%2C+Sch%C3%B6nbrunner+Schlo%C3%9Fstra%C3%9Fe+47%2C+1130+Wien%7CGloriette+Sch%C3%B6nbrunn%2C+Gloriettestra%C3%9Fe%2C+1130+Wien&destination=Sch%C3%B6nbrunn+U%2C+1130+Wien&travelmode=walking"
      }
    ],
    places: [
      {
        name: "Schönbrunn Palace Park",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Sch%C3%B6nbrunn+Palace+Park%2C+Sch%C3%B6nbrunner+Schlo%C3%9Fstra%C3%9Fe+47%2C+1130+Wien"
      },
      {
        name: "Gloriette Viewpoint",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Gloriette+Sch%C3%B6nbrunn%2C+Gloriettestra%C3%9Fe%2C+1130+Wien"
      }
    ]
  },
  {
    id: "d1-oldtown-eistraum",
    dayIndex: 0,
    dateISO: "2027-01-22",
    start: "16:50",
    end: "19:15",
    displayTime: "16:50 – 19:15",
    city: "Vienna",
    title: "Old Town Lights & Wiener Eistraum Opening Night",
    summary:
      "Ride U4 to Karlsplatz and walk Kärntner Straße → St. Stephen's Cathedral → Graben → Kohlmarkt → Hofburg → Rathausplatz on Opening Day of Wiener Eistraum 2027 (open until 22:00).",
    choices: [
      {
        badge: "Recommended",
        title: "Option A — Rink Village Walk + Hot Punsch",
        detail: "Open-access stroll through the illuminated City Hall park to watch skaters on the Sky Rink and grab hot Punsch or a Käsekrainer sausage."
      },
      {
        badge: "Optional",
        title: "Option B — Ice Skating on the Sky Rink",
        detail: "Skate the two-level ice paths; skate hire & lockers available on-site (or book online ahead)."
      }
    ],
    note: "U4 Schönbrunn → Karlsplatz takes 10 min (covered by 24h pass); the 6-stop Old Town walk is ~35 min.",
    routes: [
      {
        label: "6-Stop Old Town Walking Route",
        mode: "walking",
        url: "https://www.google.com/maps/dir/?api=1&origin=Karlsplatz%2C+1010+Wien&waypoints=K%C3%A4rntner+Stra%C3%9Fe%2C+1010+Wien%7CStephansplatz+3%2C+1010+Wien%7CGraben%2C+1010+Wien%7CKohlmarkt%2C+1010+Wien%7CMichaelerplatz%2C+1010+Wien&destination=Rathausplatz%2C+1010+Wien&travelmode=walking"
      },
      {
        label: "Transit to Start (Hotel → Karlsplatz)",
        mode: "transit",
        url: "https://www.google.com/maps/dir/?api=1&origin=Grand+Hotel+Palace+Sch%C3%B6nbrunn%2C+Wien&destination=Karlsplatz%2C+1010+Wien&travelmode=transit"
      }
    ],
    places: [
      {
        name: "Kärntner Straße",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=K%C3%A4rntner+Stra%C3%9Fe%2C+1010+Wien"
      },
      {
        name: "St. Stephen's Cathedral",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=St.+Stephen%27s+Cathedral%2C+Stephansplatz+3%2C+1010+Wien"
      },
      {
        name: "Graben",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Graben%2C+1010+Wien"
      },
      {
        name: "Kohlmarkt",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Kohlmarkt%2C+1010+Wien"
      },
      {
        name: "Hofburg",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=The+Hofburg%2C+1010+Wien"
      },
      {
        name: "Rathausplatz",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Rathausplatz%2C+1010+Wien"
      },
      {
        name: "Wiener Eistraum Official",
        kind: "info",
        url: "https://www.wienereistraum.com/en/"
      }
    ]
  },
  {
    id: "d1-sauna",
    dayIndex: 0,
    dateISO: "2027-01-22",
    start: "19:30",
    end: "21:00",
    displayTime: "19:30 – 21:00",
    city: "Vienna",
    title: "Hotel Finnish Sauna & Steam Room",
    summary:
      "Ride the U-Bahn back to Grand Hotel Palace Schönbrunn and warm up in the Finnish sauna, steam bath, and relaxation loungers (open 16:00–22:00).",
    note: "Bathrobes & slippers are in your room. Place your Foodora/Wolt delivery order around 20:30 so dinner arrives right as you finish.",
    routes: [
      {
        label: "Transit Route (Rathausplatz → Hotel)",
        mode: "transit",
        url: "https://www.google.com/maps/dir/?api=1&origin=Rathausplatz%2C+1010+Wien&destination=Grand+Hotel+Palace+Sch%C3%B6nbrunn%2C+Wien&travelmode=transit"
      }
    ],
    places: [
      {
        name: "Grand Hotel Palace Schönbrunn",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Grand+Hotel+Palace+Sch%C3%B6nbrunn%2C+Wien"
      }
    ]
  },
  {
    id: "d1-netflix",
    dayIndex: 0,
    dateISO: "2027-01-22",
    start: "21:00",
    end: "23:59",
    displayTime: "21:00 – Late",
    city: "Vienna",
    title: "Online Delivery, Supermarket Drinks & Netflix",
    summary:
      "Order dinner to Schlossallee 8 via Foodora or Wolt (wood-fired pizza, smash burgers, ramen, sushi, or kebap/bowls), crack open your chilled SPAR beers/wine, and relax on the 49″ HD TV.",
    note: "Meet the courier at the main hotel lobby entrance. Forgot drinks? U3 Supermarkt Westbahnhof is open until 01:00 on direct Tram 52/60.",
    routes: [],
    places: [
      {
        name: "Foodora Austria",
        kind: "info",
        url: "https://www.foodora.at/en/"
      },
      {
        name: "Wolt",
        kind: "info",
        url: "https://wolt.com/"
      },
      {
        name: "U3 Supermarkt Westbahnhof (Open → 01:00)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=U3+Supermarkt%2C+Westbahnhof%2C+Wien"
      }
    ]
  },

  // ================= DAY 2: SATURDAY 23 JAN (VIENNA) =================
  {
    id: "d2-breakfast",
    dayIndex: 1,
    dateISO: "2027-01-23",
    start: "07:45",
    end: "08:40",
    displayTime: "07:45 – 08:40",
    city: "Vienna",
    title: "Hotel Buffet Breakfast",
    summary:
      "Enjoy the hot & cold buffet breakfast at Grand Hotel Palace Schönbrunn. If you already walked Schönbrunn Park on Friday and skip Option B next, sleep in and eat ~09:15–10:15!",
    note: "Official Saturday breakfast hours: 06:30–10:30.",
    routes: [],
    places: [
      {
        name: "Grand Hotel Palace Schönbrunn",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Grand+Hotel+Palace+Sch%C3%B6nbrunn%2C+Wien"
      }
    ]
  },
  {
    id: "d2-schoenbrunn",
    dayIndex: 1,
    dateISO: "2027-01-23",
    start: "08:50",
    end: "10:45",
    displayTime: "08:50 – 10:45",
    city: "Vienna",
    title: "Schönbrunn Palace — Sleep In, Gardens, or Interior",
    summary:
      "Sleep in until ~09:30 if you did the sunset walk Friday! Otherwise walk 8 minutes from the hotel to Schönbrunn for the royal grounds or an interior audio-guide tour.",
    choices: [
      {
        badge: "Recommended",
        title: "Option A — Sleep In / Gardens Backup",
        detail: "Sleep in if walked Friday! Otherwise stroll the grand courtyard, French baroque parterre & Gloriette ground terrace (open 06:30–17:30)."
      },
      {
        badge: "Optional",
        title: "Option B — Go Inside Palace",
        detail: "Pre-book 09:00 timed entry (State Apartments or 40-room Palace Tour; crowded & no indoor photography allowed)."
      }
    ],
    note: "Skipping Option B gives you an unhurried Saturday morning.",
    routes: [
      {
        label: "Walking Route (Hotel → Schönbrunn)",
        mode: "walking",
        url: "https://www.google.com/maps/dir/?api=1&origin=Grand+Hotel+Palace+Sch%C3%B6nbrunn%2C+Wien&destination=Sch%C3%B6nbrunn+Palace%2C+Sch%C3%B6nbrunner+Schlo%C3%9Fstra%C3%9Fe+47%2C+1130+Wien&travelmode=walking"
      }
    ],
    places: [
      {
        name: "Schönbrunn Palace Park",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Sch%C3%B6nbrunn+Palace+Park%2C+Sch%C3%B6nbrunner+Schlo%C3%9Fstra%C3%9Fe+47%2C+1130+Wien"
      },
      {
        name: "Gloriette",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Gloriette+Sch%C3%B6nbrunn%2C+Gloriettestra%C3%9Fe%2C+1130+Wien"
      },
      {
        name: "Schönbrunn Palace",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Sch%C3%B6nbrunn+Palace%2C+Sch%C3%B6nbrunner+Schlo%C3%9Fstra%C3%9Fe+47%2C+1130+Wien"
      },
      {
        name: "Schönbrunn Tickets",
        kind: "info",
        url: "https://www.schoenbrunn.at/en/tickets-and-prices/all-tickets-tours"
      }
    ]
  },
  {
    id: "d2-belvedere",
    dayIndex: 1,
    dateISO: "2027-01-23",
    start: "11:00",
    end: "13:00",
    displayTime: "11:00 – 13:00",
    city: "Vienna",
    title: "Belvedere Palace — Gardens or Interior",
    summary:
      "Ride U4 to Karlsplatz + Tram D (3 stops) to Schloss Belvedere. Enjoy the grand terraced baroque gardens, or go inside Upper Belvedere for Klimt's The Kiss.",
    choices: [
      {
        badge: "Gardens Walk",
        title: "Option A — Baroque Gardens Only",
        detail: "Walk downhill through Belvedere Palace Gardens (open 07:00–17:30 in Jan) between Upper & Lower Belvedere for sphinx statues, fountains & skyline views."
      },
      {
        badge: "Optional Interior",
        title: "Option B — Inside Upper Belvedere",
        detail: "Pre-book an 11:30 slot to see Gustav Klimt's original The Kiss, Egon Schiele & the Marble Hall."
      }
    ],
    note: "Covered by your 24h WienMobil pass (~25–30 min from Schönbrunn).",
    routes: [
      {
        label: "Transit to Belvedere",
        mode: "transit",
        url: "https://www.google.com/maps/dir/?api=1&origin=Sch%C3%B6nbrunn+Palace%2C+Sch%C3%B6nbrunner+Schlo%C3%9Fstra%C3%9Fe+47%2C+1130+Wien&destination=Austrian+Gallery+Belvedere%2C+Prinz-Eugen-Stra%C3%9Fe+27%2C+1030+Wien&travelmode=transit"
      },
      {
        label: "Gardens Walk (Upper → Lower Belvedere)",
        mode: "walking",
        url: "https://www.google.com/maps/dir/?api=1&origin=Austrian+Gallery+Belvedere%2C+Prinz-Eugen-Stra%C3%9Fe+27%2C+1030+Wien&destination=Lower+Belvedere%2C+Rennweg+6%2C+1030+Wien&travelmode=walking"
      }
    ],
    places: [
      {
        name: "Belvedere Palace Gardens",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Belvedere-Schlossgarten%2C+Prinz-Eugen-Stra%C3%9Fe+27%2C+1030+Wien"
      },
      {
        name: "Upper Belvedere (Austrian Gallery)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Austrian+Gallery+Belvedere%2C+Prinz-Eugen-Stra%C3%9Fe+27%2C+1030+Wien"
      },
      {
        name: "Belvedere Gardens Info",
        kind: "info",
        url: "https://www.belvedere.at/en/belvedere/gardens"
      },
      {
        name: "Upper Belvedere Tickets",
        kind: "info",
        url: "https://www.belvedere.at/en/visit/upper-belvedere"
      }
    ]
  },
  {
    id: "d2-lunch",
    dayIndex: 1,
    dateISO: "2027-01-23",
    start: "13:15",
    end: "14:30",
    displayTime: "13:15 – 14:30",
    city: "Vienna",
    title: "Quick Fast-Food Lunch",
    summary:
      "Grab a fast, warm lunch right along your route from Belvedere toward the afternoon museums—zero reservation needed.",
    choices: [
      {
        badge: "Primary Plan",
        title: "Fast Food on Route",
        detail: "McDonald's Schwarzenbergplatz (closest from Lower Belvedere), McDonald's Mariahilfer Str. (by MuseumsQuartier), Burger King Annagasse, KFC Mariahilfer Str., or Five Guys Graben."
      },
      {
        badge: "Sit-Down Alternative",
        title: "Classic Viennese Schnitzel / Tafelspitz",
        detail: "Lugeck, Figlmüller, or cozy courtyard Glacis Beisl (reserve ahead if choosing sit-down)."
      }
    ],
    note: "~10 min walk or 2 stops on Tram 71/D from Lower Belvedere to Schwarzenbergplatz.",
    routes: [
      {
        label: "Walk (Lower Belvedere → Schwarzenbergplatz)",
        mode: "walking",
        url: "https://www.google.com/maps/dir/?api=1&origin=Lower+Belvedere%2C+Rennweg+6%2C+1030+Wien&destination=McDonald%27s%2C+Schwarzenbergplatz+17%2C+1010+Wien&travelmode=walking"
      },
      {
        label: "Full Walk (Upper Belvedere → Gardens → Lunch)",
        mode: "walking",
        url: "https://www.google.com/maps/dir/?api=1&origin=Austrian+Gallery+Belvedere%2C+Prinz-Eugen-Stra%C3%9Fe+27%2C+1030+Wien&waypoints=Lower+Belvedere%2C+Rennweg+6%2C+1030+Wien&destination=McDonald%27s%2C+Schwarzenbergplatz+17%2C+1010+Wien&travelmode=walking"
      }
    ],
    places: [
      {
        name: "McDonald's (Schwarzenbergplatz 17)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=McDonald%27s%2C+Schwarzenbergplatz+17%2C+1010+Wien"
      },
      {
        name: "McDonald's (Mariahilfer Str. 22–24)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=McDonald%27s%2C+Mariahilfer+Stra%C3%9Fe+22-24%2C+1070+Wien"
      },
      {
        name: "Burger King (Annagasse 3)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Burger+King+Annagasse%2C+Annagasse+3%2C+1010+Wien"
      },
      {
        name: "KFC (Mariahilfer Str. 119)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=KFC%2C+Mariahilfer+Stra%C3%9Fe+119%2C+1060+Wien"
      },
      {
        name: "Five Guys (Graben 30)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Five+Guys%2C+Graben+30%2C+1010+Wien"
      },
      {
        name: "Lugeck (Sit-Down Alt)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Lugeck%2C+Lugeck+4%2C+1010+Wien"
      },
      {
        name: "Figlmüller (Sit-Down Alt)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Figlm%C3%BCller+at+Wollzeile%2C+Wollzeile+5%2C+1010+Wien"
      },
      {
        name: "Glacis Beisl (Sit-Down Alt)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Glacis+Beisl%2C+Breite+Gasse+4%2C+1070+Wien"
      }
    ]
  },
  {
    id: "d2-museum",
    dayIndex: 1,
    dateISO: "2027-01-23",
    start: "14:45",
    end: "16:30",
    displayTime: "14:45 – 16:30",
    city: "Vienna",
    title: "Vienna Indoor Highlight (Pick 1)",
    summary:
      "Grand imperial Habsburg interiors (photos allowed!) plus 90 minutes of indoor warmth in January. Pick just one:",
    choices: [
      {
        badge: "Quick Baroque Highlight",
        title: "Austrian National Library State Hall",
        detail: "~40 min visit; breathtaking 18th-century baroque library hall inside the Hofburg."
      },
      {
        badge: "Grand Palace Museum",
        title: "Kunsthistorisches Museum — KHM",
        detail: "Jaw-dropping marble & gold staircase, Bruegel, Vermeer, and palatial galleries."
      },
      {
        badge: "Modern Art + Habsburg Rooms",
        title: "Albertina Museum",
        detail: "Monet to Chagall, Picasso–Bacon exhibition & furnished Habsburg State Rooms."
      }
    ],
    note: "All 3 are open until 18:00 with tickets available on the spot. Outdoor alternative if skipping museums: stroll Hofburg courtyards, Heldenplatz & MuseumsQuartier.",
    routes: [
      {
        label: "Afternoon Walk (Museum → Café → Spittelberg)",
        mode: "walking",
        url: "https://www.google.com/maps/dir/?api=1&origin=Josefsplatz+1%2C+1010+Wien&waypoints=Kunsthistorisches+Museum+Wien%2C+Maria-Theresien-Platz%2C+1010+Wien%7CMuseumsQuartier+Wien%2C+Museumsplatz+1%2C+1070+Wien%7CCaf%C3%A9+Sperl%2C+Gumpendorfer+Stra%C3%9Fe+11%2C+1060+Wien&destination=Spittelberggasse%2C+1070+Wien&travelmode=walking"
      }
    ],
    places: [
      {
        name: "National Library State Hall",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=State+Hall+of+the+Austrian+National+Library%2C+Josefsplatz+1%2C+1010+Wien"
      },
      {
        name: "Kunsthistorisches Museum (KHM)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Kunsthistorisches+Museum+Wien%2C+Maria-Theresien-Platz%2C+1010+Wien"
      },
      {
        name: "Albertina Museum",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Albertina%2C+Albertinaplatz+1%2C+1010+Wien"
      },
      {
        name: "MuseumsQuartier",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=MuseumsQuartier+Wien%2C+Museumsplatz+1%2C+1070+Wien"
      }
    ]
  },
  {
    id: "d2-kaffeehaus",
    dayIndex: 1,
    dateISO: "2027-01-23",
    start: "16:30",
    end: "17:45",
    displayTime: "16:30 – 17:45",
    city: "Vienna",
    title: "Classic Viennese Kaffeehaus & Spittelberg Stroll",
    summary:
      "Share Wiener Melange + Apfelstrudel, Sachertorte, or Kaiserschmarrn at Café Sperl, Café Hawelka, or Demel (also check if Café Central has reopened from its 2026 renovation), then stroll the historic Biedermeier lanes of Spittelberg.",
    note: "Peak Saturday café hour—arrive around 16:30 for a table, and top up any extra supermarket drinks before the 18:00 Saturday close if needed!",
    routes: [
      {
        label: "Walking Route (Museum → Café Sperl → Spittelberg)",
        mode: "walking",
        url: "https://www.google.com/maps/dir/?api=1&origin=Josefsplatz+1%2C+1010+Wien&waypoints=Kunsthistorisches+Museum+Wien%2C+Maria-Theresien-Platz%2C+1010+Wien%7CMuseumsQuartier+Wien%2C+Museumsplatz+1%2C+1070+Wien%7CCaf%C3%A9+Sperl%2C+Gumpendorfer+Stra%C3%9Fe+11%2C+1060+Wien&destination=Spittelberggasse%2C+1070+Wien&travelmode=walking"
      }
    ],
    places: [
      {
        name: "Café Sperl",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Caf%C3%A9+Sperl%2C+Gumpendorfer+Stra%C3%9Fe+11%2C+1060+Wien"
      },
      {
        name: "Café Hawelka",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Caf%C3%A9+Hawelka%2C+Dorotheergasse+6%2C+1010+Wien"
      },
      {
        name: "Demel",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Demel%2C+Kohlmarkt+14%2C+1010+Wien"
      },
      {
        name: "Café Central (Check Reopening)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Caf%C3%A9+Central%2C+Herrengasse+14%2C+1010+Wien"
      },
      {
        name: "Spittelberg Lanes",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Spittelberggasse%2C+1070+Wien"
      }
    ]
  },
  {
    id: "d2-sauna",
    dayIndex: 1,
    dateISO: "2027-01-23",
    start: "18:00",
    end: "19:45",
    displayTime: "18:00 – 19:45",
    city: "Vienna",
    title: "Hotel Sauna & Steam Room (Round 2)",
    summary:
      "Ride U4 or Tram 52/60 (~15–20 min) back to Grand Hotel Palace Schönbrunn for an unhurried sauna & steam session (open 16:00–22:00).",
    note: "Covered by your second 24h WienMobil pass—ensure Pass 2 is active before boarding!",
    routes: [
      {
        label: "Transit Route (Spittelberg → Hotel)",
        mode: "transit",
        url: "https://www.google.com/maps/dir/?api=1&origin=Spittelberggasse%2C+1070+Wien&destination=Grand+Hotel+Palace+Sch%C3%B6nbrunn%2C+Wien&travelmode=transit"
      }
    ],
    places: [
      {
        name: "Grand Hotel Palace Schönbrunn",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Grand+Hotel+Palace+Sch%C3%B6nbrunn%2C+Wien"
      }
    ]
  },
  {
    id: "d2-netflix",
    dayIndex: 1,
    dateISO: "2027-01-23",
    start: "20:00",
    end: "23:59",
    displayTime: "20:00 – Late",
    city: "Vienna",
    title: "Online Delivery, Supermarket Wine/Beer & Netflix",
    summary:
      "Order Foodora or Wolt (great night for Schnitzel delivery, Levantine mezze, Thai/Vietnamese, kebap platters, or burgers) and unwind in robes with your chilled Austrian wine & beer.",
    note: "On-site lobby bar Sissy & Joe is also downstairs if you feel like one drink.",
    routes: [],
    places: [
      {
        name: "Foodora Austria",
        kind: "info",
        url: "https://www.foodora.at/en/"
      },
      {
        name: "Wolt",
        kind: "info",
        url: "https://wolt.com/"
      },
      {
        name: "Sissy & Joe (Hotel Bar)",
        kind: "info",
        url: "https://grandpalace.at/en/"
      }
    ]
  },

  // ================= DAY 3: SUNDAY 24 JAN (VIENNA → PRAGUE) =================
  {
    id: "d3-breakfast",
    dayIndex: 2,
    dateISO: "2027-01-24",
    start: "07:45",
    end: "09:00",
    displayTime: "07:45 – 09:00",
    city: "Vienna",
    title: "Hotel Buffet Breakfast",
    summary:
      "Enjoy your final Vienna buffet breakfast at Grand Hotel Palace Schönbrunn before packing up.",
    note: "Eat before 10:30 unless reception confirmed extended Sunday hours (11:00).",
    routes: [],
    places: [
      {
        name: "Grand Hotel Palace Schönbrunn",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Grand+Hotel+Palace+Sch%C3%B6nbrunn%2C+Wien"
      }
    ]
  },
  {
    id: "d3-transfer-hbf",
    dayIndex: 2,
    dateISO: "2027-01-24",
    start: "09:15",
    end: "10:15",
    displayTime: "09:15 – 10:15",
    city: "Vienna",
    title: "Check-Out & Transfer to Wien Hbf",
    summary:
      "Check out ~09:30 and ride U4 (Schönbrunn → Karlsplatz) + U1 (Südtiroler Platz–Hbf) to Wien Hauptbahnhof. Grab train sandwiches & pastries at Sunday-open INTERSPAR pronto (06:00–23:00).",
    note: "If riding RegioJet, lounge coffee & water are available in the RegioJet Lounge next to the main entrance from 09:39.",
    routes: [
      {
        label: "Transit Route (Hotel → Wien Hbf)",
        mode: "transit",
        url: "https://www.google.com/maps/dir/?api=1&origin=Grand+Hotel+Palace+Sch%C3%B6nbrunn%2C+Wien&destination=Wien+Hauptbahnhof%2C+Am+Hauptbahnhof+1%2C+1100+Wien&travelmode=transit"
      }
    ],
    places: [
      {
        name: "Wien Hauptbahnhof",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Wien+Hauptbahnhof%2C+Am+Hauptbahnhof+1%2C+1100+Wien"
      },
      {
        name: "INTERSPAR pronto (Wien Hbf)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=INTERSPAR+pronto%2C+Am+Hauptbahnhof+1%2C+1100+Wien"
      }
    ]
  },
  {
    id: "d3-train",
    dayIndex: 2,
    dateISO: "2027-01-24",
    start: "10:39",
    end: "14:53",
    displayTime: "10:39 – 14:53",
    city: "Vienna → Prague",
    title: "Direct Train: Wien Hbf → Praha hl.n.",
    summary:
      "Ride RegioJet RJ 1032 (10:39 → 14:53, 4h 14m, onboard snacks/sushi & barista coffees) or ÖBB Railjet RJ 252 (11:10 → 15:23, 4h 13m, restaurant car) straight to central Prague.",
    note: "Onboard Wi-Fi & 230V sockets at seats. Keep physical passports handy for temporary land-border checks.",
    routes: [
      {
        label: "Rail Route (Wien Hbf → Praha hl.n.)",
        mode: "transit",
        url: "https://www.google.com/maps/dir/?api=1&origin=Wien+Hauptbahnhof%2C+Am+Hauptbahnhof+1%2C+1100+Wien&destination=Prague+Main+Train+Station%2C+Wilsonova+8%2C+Praha&travelmode=transit"
      }
    ],
    places: [
      {
        name: "Wien Hbf",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Wien+Hauptbahnhof%2C+Am+Hauptbahnhof+1%2C+1100+Wien"
      },
      {
        name: "Praha hl.n. (Main Station)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Prague+Main+Train+Station%2C+Wilsonova+8%2C+Praha"
      },
      {
        name: "RegioJet",
        kind: "info",
        url: "https://regiojet.com/"
      },
      {
        name: "ÖBB Ticket Shop",
        kind: "info",
        url: "https://shop.oebbtickets.at/en/ticket"
      }
    ]
  },
  {
    id: "d3-metro-hotel",
    dayIndex: 2,
    dateISO: "2027-01-24",
    start: "14:55",
    end: "15:25",
    displayTime: "14:55 – 15:25",
    city: "Prague",
    title: "Praha hl.n. → Grand Hotel Prague Towers",
    summary:
      "Activate 2 × 24h PID digital passes in the PID Lítačka app and hop on Metro Line C (Red, toward Háje): Hlavní nádraží → Vyšehrad (3 stops / 6 min + 2 min walk).",
    note: "Optional quick stop: BILLA right inside Praha hl.n. concourse if you want to grab evening beers immediately on arrival.",
    routes: [
      {
        label: "Metro C Route (Station → Hotel)",
        mode: "transit",
        url: "https://www.google.com/maps/dir/?api=1&origin=Prague+Main+Train+Station%2C+Wilsonova+8%2C+Praha&destination=Grand+Hotel+Prague+Towers%2C+Kongresov%C3%A1+1%2C+Praha+4&travelmode=transit"
      }
    ],
    places: [
      {
        name: "Praha hl.n.",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Prague+Main+Train+Station%2C+Wilsonova+8%2C+Praha"
      },
      {
        name: "Grand Hotel Prague Towers",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Grand+Hotel+Prague+Towers%2C+Kongresov%C3%A1+1%2C+Praha+4"
      },
      {
        name: "BILLA (Praha hl.n.)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=BILLA%2C+Wilsonova+8%2C+Praha+2"
      },
      {
        name: "PID Lítačka Info",
        kind: "info",
        url: "https://pid.cz/en/tickets-and-fare/"
      }
    ]
  },
  {
    id: "d3-prague-checkin",
    dayIndex: 2,
    dateISO: "2027-01-24",
    start: "15:25",
    end: "16:00",
    displayTime: "15:25 – 16:00",
    city: "Prague",
    title: "Check-In (15:00) & Castle-View Room",
    summary:
      "Check into your Castle-View Room at Grand Hotel Prague Towers (Kongresová 1). Ask reception for the CZECH INN Prague Pass and confirm your 2 daily Spa Towers visits (Sun + Mon).",
    note: "Arrival aligns right after 15:00 check-in—zero waiting with luggage.",
    routes: [],
    places: [
      {
        name: "Grand Hotel Prague Towers",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Grand+Hotel+Prague+Towers%2C+Kongresov%C3%A1+1%2C+Praha+4"
      },
      {
        name: "CZECH INN Prague Pass",
        kind: "info",
        url: "https://praguepass.eu/en/"
      }
    ]
  },
  {
    id: "d3-vysehrad",
    dayIndex: 2,
    dateISO: "2027-01-24",
    start: "16:00",
    end: "16:50",
    displayTime: "16:00 – 16:50",
    city: "Prague",
    title: "Sunset at Vyšehrad Fortress",
    summary:
      "Walk 5 minutes from the hotel onto Prague's 10th-century clifftop ramparts for ~16:43 CET sunset over the Vltava River and Prague Castle, passing the Basilica of St. Peter & St. Paul.",
    note: "Open 24/7 with peaceful winter sunset views away from Old Town crowds.",
    routes: [
      {
        label: "Sunset Walk (Hotel → Vyšehrad → Basilica)",
        mode: "walking",
        url: "https://www.google.com/maps/dir/?api=1&origin=Grand+Hotel+Prague+Towers%2C+Kongresov%C3%A1+1%2C+Praha+4&waypoints=Vy%C5%A1ehrad%2C+V+Pevnosti%2C+Praha+2&destination=Saints+Peter+%26+Paul+Basilica%2C+%C5%A0tulcova%2C+Praha+2&travelmode=walking"
      }
    ],
    places: [
      {
        name: "Vyšehrad Fortress",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Vy%C5%A1ehrad%2C+V+Pevnosti%2C+Praha+2"
      },
      {
        name: "Basilica of St. Peter & St. Paul",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Saints+Peter+%26+Paul+Basilica%2C+%C5%A0tulcova%2C+Praha+2"
      }
    ]
  },
  {
    id: "d3-oldtown-night",
    dayIndex: 2,
    dateISO: "2027-01-24",
    start: "17:00",
    end: "19:15",
    displayTime: "17:00 – 19:15",
    city: "Prague",
    title: "Prague by Night & Sunday Supermarket Run",
    summary:
      "Ride Tram 17 or Metro C to Old Town Square (lit Týn Church & Astronomical Clock) → cobbled lanes → illuminated Charles Bridge. Pick up Czech craft lagers (Pilsner Urquell, Matuška, Kozel Černý), wine & snacks on the way back at Albert (Arkády Pankrác)—or order via Wolt Market!",
    note: "Unlike Austria, Czech supermarkets are open Sunday evenings: Albert at Arkády Pankrác (1 stop past Vyšehrad on Metro C) is open until 22:00.",
    routes: [
      {
        label: "Night Walk (Old Town Sq → Charles Bridge)",
        mode: "walking",
        url: "https://www.google.com/maps/dir/?api=1&origin=Old+Town+Square%2C+Starom%C4%9Bstsk%C3%A9+n%C3%A1m%C4%9Bst%C3%AD%2C+Praha+1&waypoints=Karlova%2C+110+00+Star%C3%A9+M%C4%9Bsto%2C+Praha+1&destination=Charles+Bridge%2C+Karl%C5%AFv+most%2C+Praha+1&travelmode=walking"
      },
      {
        label: "Transit (Vyšehrad → Old Town Sq)",
        mode: "transit",
        url: "https://www.google.com/maps/dir/?api=1&origin=Saints+Peter+%26+Paul+Basilica%2C+%C5%A0tulcova%2C+Praha+2&destination=Old+Town+Square%2C+Starom%C4%9Bstsk%C3%A9+n%C3%A1m%C4%9Bst%C3%AD%2C+Praha+1&travelmode=transit"
      },
      {
        label: "Transit via Albert Supermarket",
        mode: "transit",
        url: "https://www.google.com/maps/dir/?api=1&origin=Charles+Bridge%2C+Karl%C5%AFv+most%2C+Praha+1&destination=Albert+Hypermarket%2C+Na+Pankr%C3%A1ci+86%2C+Praha+4&travelmode=transit"
      }
    ],
    places: [
      {
        name: "Old Town Square",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Old+Town+Square%2C+Starom%C4%9Bstsk%C3%A9+n%C3%A1m%C4%9Bst%C3%AD%2C+Praha+1"
      },
      {
        name: "Charles Bridge",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Charles+Bridge%2C+Karl%C5%AFv+most%2C+Praha+1"
      },
      {
        name: "Albert (Arkády Pankrác · Open → 22:00)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Albert+Hypermarket%2C+Na+Pankr%C3%A1ci+86%2C+Praha+4"
      }
    ]
  },
  {
    id: "d3-spa-1",
    dayIndex: 2,
    dateISO: "2027-01-24",
    start: "19:30",
    end: "20:45",
    displayTime: "19:30 – 20:45",
    city: "Prague",
    title: "Spa Towers — Evening Swim & Sauna (Floors 25–26)",
    summary:
      "Return to Grand Hotel Prague Towers for your Sunday nighttime swim in the 26th-floor panoramic indoor pool + Finnish & steam sauna + cooling pool (open 07:00–22:00).",
    note: "Prime nighttime views over illuminated Prague, getting you back to the room relaxed and ready to eat by 20:45.",
    routes: [
      {
        label: "Direct Transit Back (Bridge → Hotel)",
        mode: "transit",
        url: "https://www.google.com/maps/dir/?api=1&origin=Charles+Bridge%2C+Karl%C5%AFv+most%2C+Praha+1&destination=Grand+Hotel+Prague+Towers%2C+Kongresov%C3%A1+1%2C+Praha+4&travelmode=transit"
      }
    ],
    places: [
      {
        name: "Grand Hotel Prague Towers",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Grand+Hotel+Prague+Towers%2C+Kongresov%C3%A1+1%2C+Praha+4"
      }
    ]
  },
  {
    id: "d3-netflix",
    dayIndex: 2,
    dateISO: "2027-01-24",
    start: "20:45",
    end: "23:59",
    displayTime: "20:45 – Late",
    city: "Prague",
    title: "Online Delivery, Czech Beer/Wine & Castle-View Netflix",
    summary:
      "Order via Wolt, Bolt Food, or Foodora to Kongresová 1 (top picks: Dish burgers, Las Adelitas tacos, pho/bun bo nam bo, Neapolitan pizza, KFC/McDonald's, or Indian) and chill facing the lit Prague Castle skyline.",
    note: "Wolt Market also delivers extra chilled beers, wine & snacks until 00:00.",
    routes: [],
    places: [
      {
        name: "Wolt",
        kind: "info",
        url: "https://wolt.com/"
      },
      {
        name: "Bolt Food",
        kind: "info",
        url: "https://food.bolt.eu/"
      },
      {
        name: "Jazz Dock (Optional w/ Pass)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Jazz+Dock%2C+Jan%C3%A1%C4%8Dkovo+n%C3%A1b%C5%99e%C5%BE%C3%AD+2%2C+Praha+5"
      },
      {
        name: "Reduta Jazz Club (Optional w/ Pass)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Reduta+Jazz+Club%2C+N%C3%A1rodn%C3%AD+20%2C+Praha+1"
      }
    ]
  },

  // ================= DAY 4: MONDAY 25 JAN (PRAGUE & DEPARTURES) =================
  {
    id: "d4-spa-2",
    dayIndex: 3,
    dateISO: "2027-01-25",
    start: "07:30",
    end: "08:30",
    displayTime: "07:30 – 08:30",
    city: "Prague",
    title: "Spa Towers — Morning Swim & Sauna (Floors 25–26)",
    summary:
      "Use Monday's daily spa visit at Grand Hotel Prague Towers (opens 07:00) for a quiet morning swim & sauna above the daylight Prague skyline.",
    note: "Ask reception for spa towels if needed.",
    routes: [],
    places: [
      {
        name: "Grand Hotel Prague Towers",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Grand+Hotel+Prague+Towers%2C+Kongresov%C3%A1+1%2C+Praha+4"
      }
    ]
  },
  {
    id: "d4-breakfast",
    dayIndex: 3,
    dateISO: "2027-01-25",
    start: "08:45",
    end: "09:45",
    displayTime: "08:45 – 09:45",
    city: "Prague",
    title: "Hotel Buffet Breakfast",
    summary:
      "Enjoy the buffet breakfast at Let's Eat in Grand Hotel Prague Towers.",
    note: "Served 06:30–11:00.",
    routes: [],
    places: [
      {
        name: "Grand Hotel Prague Towers",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Grand+Hotel+Prague+Towers%2C+Kongresov%C3%A1+1%2C+Praha+4"
      }
    ]
  },
  {
    id: "d4-checkout",
    dayIndex: 3,
    dateISO: "2027-01-25",
    start: "09:45",
    end: "10:15",
    displayTime: "09:45 – 10:15",
    city: "Prague",
    title: "Check-Out & Luggage Storage",
    summary:
      "Check out before the 11:30 deadline and store your bags with reception so you explore Prague hands-free until 16:05.",
    note: "Confirm mobile online check-in & boarding passes for both evening flights.",
    routes: [],
    places: [
      {
        name: "Grand Hotel Prague Towers",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Grand+Hotel+Prague+Towers%2C+Kongresov%C3%A1+1%2C+Praha+4"
      }
    ]
  },
  {
    id: "d4-castle",
    dayIndex: 3,
    dateISO: "2027-01-25",
    start: "10:15",
    end: "12:45",
    displayTime: "10:15 – 12:45",
    city: "Prague",
    title: "Prague Castle",
    summary:
      "Ride Metro C (2 stops to Muzeum) → Metro A (3 stops to Malostranská) → Tram 22 (2 stops uphill straight to Pražský hrad, ~23 min, no uphill hike!).",
    choices: [
      {
        badge: "Recommended Interior",
        title: "Main Circuit Ticket",
        detail: "Covers 4 historic interiors: St. Vitus Cathedral (interior requires ticket), Old Royal Palace, St. George's Basilica & Golden Lane."
      },
      {
        badge: "Outdoor Option",
        title: "Courtyards & Viewpoints Only",
        detail: "Walk all 3 Castle courtyards, exterior of St. Vitus, 12:00 Changing of the Guard & panoramic terraces."
      }
    ],
    note: "All interiors open Monday 09:00–16:00 in winter; buy tickets on-site or online. CZECH INN Prague Pass covers perks at standalone Castle exhibitions (separate from Main Circuit) & Lobkowicz Palace.",
    routes: [
      {
        label: "Transit to Castle (Metro C + A + Tram 22)",
        mode: "transit",
        url: "https://www.google.com/maps/dir/?api=1&origin=Grand+Hotel+Prague+Towers%2C+Kongresov%C3%A1+1%2C+Praha+4&destination=Pra%C5%BEsk%C3%BD+hrad%2C+119+08+Praha+1&travelmode=transit"
      }
    ],
    places: [
      {
        name: "Prague Castle",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Prague+Castle%2C+Hrad%C4%8Dany%2C+Praha+1"
      },
      {
        name: "Prague Castle Tickets",
        kind: "info",
        url: "https://www.hrad.cz/en/prague-castle-for-visitors/tickets"
      },
      {
        name: "Lobkowicz Palace",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Lobkowicz+Palace%2C+Ji%C5%99sk%C3%A1+3%2C+Praha+1"
      }
    ]
  },
  {
    id: "d4-malastrana-lunch",
    dayIndex: 3,
    dateISO: "2027-01-25",
    start: "12:45",
    end: "14:35",
    displayTime: "12:45 – 14:35",
    city: "Prague",
    title: "Malá Strana Walk, Must-Try Czech Lunch & Charles Bridge",
    summary:
      "Walk downhill via Nerudova Street → John Lennon Wall → Kampa Island. Sit down (~13:15) for Svíčková (beef sirloin in cream sauce w/ dumplings), goulash, fried cheese (smažák), or crispy pork knuckle + unpasteurized copper-tank Pilsner Urquell (hladinka pour), then cross Charles Bridge in daylight!",
    note: "~40 min downhill walking total + ~1h sit-down lunch. Lokál U Bílé kuželky opens 11:00 and Pork's Mostecká opens 12:00 on Mondays (Bistro Judita is also a Prague Pass partner).",
    routes: [
      {
        label: "7-Stop Castle → Malá Strana → Clock Tower Walk",
        mode: "walking",
        url: "https://www.google.com/maps/dir/?api=1&origin=Prague+Castle%2C+Hrad%C4%8Dany%2C+Praha+1&waypoints=Nerudova%2C+Mal%C3%A1+Strana%2C+Praha+1%7CLennon+Wall%2C+Velkop%C5%99evorsk%C3%A9+n%C3%A1m%C4%9Bst%C3%AD%2C+Praha+1%7CNa+Kamp%C4%9B%2C+Mal%C3%A1+Strana%2C+Praha+1%7CLok%C3%A1l+U+B%C3%ADl%C3%A9+ku%C5%BEelky%2C+M%C3%AD%C5%A1e%C5%88sk%C3%A1+12%2C+Praha+1%7CCharles+Bridge%2C+Karl%C5%AFv+most%2C+Praha+1&destination=Starom%C4%9Bstsk%C3%A9+n%C3%A1m%C4%9Bst%C3%AD+1%2C+110+00+Praha+1&travelmode=walking"
      }
    ],
    places: [
      {
        name: "Lokál U Bílé kuželky",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Lok%C3%A1l+U+B%C3%ADl%C3%A9+ku%C5%BEelky%2C+M%C3%AD%C5%A1e%C5%88sk%C3%A1+12%2C+Praha+1"
      },
      {
        name: "Pork's (Mostecká)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Pork%27s+Mostecka%2C+Mosteck%C3%A1+16%2C+Praha+1"
      },
      {
        name: "Café Savoy",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Caf%C3%A9+Savoy%2C+V%C3%ADt%C4%9Bzn%C3%A1+5%2C+Praha+5"
      },
      {
        name: "Bistro Judita",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Bistro+Judita%2C+U+Lu%C5%BEick%C3%A9ho+semin%C3%A1%C5%99e+77%2C+Praha+1"
      },
      {
        name: "Nerudova Street",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Nerudova%2C+Mal%C3%A1+Strana%2C+Praha+1"
      },
      {
        name: "John Lennon Wall",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Lennon+Wall%2C+Velkop%C5%99evorsk%C3%A9+n%C3%A1m%C4%9Bst%C3%AD%2C+Praha+1"
      },
      {
        name: "Kampa Island",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Na+Kamp%C4%9B%2C+Mal%C3%A1+Strana%2C+Praha+1"
      },
      {
        name: "Charles Bridge",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Charles+Bridge%2C+Karl%C5%AFv+most%2C+Praha+1"
      }
    ]
  },
  {
    id: "d4-clock-tower",
    dayIndex: 3,
    dateISO: "2027-01-25",
    start: "14:35",
    end: "15:25",
    displayTime: "14:35 – 15:25",
    city: "Prague",
    title: "Old Town Hall & Astronomical Clock Tower",
    summary:
      "Ascend the 14th-century Gothic tower (ramp/stairs or glass lift) for the classic 360° rooftop panorama directly over Old Town Square & Týn Church.",
    choices: [
      {
        badge: "Optional Tower View",
        title: "Climb / Lift to Tower Deck",
        detail: "Open Mon 10:00–19:00 (ramp/stairs or optional glass lift); get tickets at the ground-floor desk rather than online."
      },
      {
        badge: "Square View",
        title: "Watch 15:00 Apostles Show from Square",
        detail: "Stay on Old Town Square for the 15:00 chime if tired—you already got panoramic views from Vyšehrad, the Castle & your 26th-floor pool."
      }
    ],
    note: "Prague City Tourism issues official tickets on the ground floor.",
    routes: [
      {
        label: "Castle → Clock Tower Walk",
        mode: "walking",
        url: "https://www.google.com/maps/dir/?api=1&origin=Prague+Castle%2C+Hrad%C4%8Dany%2C+Praha+1&waypoints=Nerudova%2C+Mal%C3%A1+Strana%2C+Praha+1%7CLennon+Wall%2C+Velkop%C5%99evorsk%C3%A9+n%C3%A1m%C4%9Bst%C3%AD%2C+Praha+1%7CNa+Kamp%C4%9B%2C+Mal%C3%A1+Strana%2C+Praha+1%7CLok%C3%A1l+U+B%C3%ADl%C3%A9+ku%C5%BEelky%2C+M%C3%AD%C5%A1e%C5%88sk%C3%A1+12%2C+Praha+1%7CCharles+Bridge%2C+Karl%C5%AFv+most%2C+Praha+1&destination=Starom%C4%9Bstsk%C3%A9+n%C3%A1m%C4%9Bst%C3%AD+1%2C+110+00+Praha+1&travelmode=walking"
      }
    ],
    places: [
      {
        name: "Old Town Hall & Clock Tower",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Prague+Astronomical+Clock&query_place_id=ChIJSS_AOemUC0cRlgaiWrJEe_E"
      },
      {
        name: "Official Info & Tickets",
        kind: "info",
        url: "https://prague.eu/en/objevujte/old-town-hall-with-astronomical-clock-staromestska-radnice-s-orlojem/"
      }
    ]
  },
  {
    id: "d4-coffee",
    dayIndex: 3,
    dateISO: "2027-01-25",
    start: "15:25",
    end: "16:05",
    displayTime: "15:25 – 16:05",
    city: "Prague",
    title: "Final Prague Coffee & Cake",
    summary:
      "Sit down at historic 1902 Café Louvre (Afternoon Tea is a Prague Pass partner—best if you skipped climbing the tower) or grab a quick specialty coffee & pastry at EMA Espresso Bar / along the walk toward Muzeum.",
    note: "~10 min walk from Old Town Square toward Muzeum / Národní třída.",
    routes: [
      {
        label: "Walking Route (Clock Tower → Café Louvre)",
        mode: "walking",
        url: "https://www.google.com/maps/dir/?api=1&origin=Starom%C4%9Bstsk%C3%A9+n%C3%A1m%C4%9Bst%C3%AD+1%2C+110+00+Praha+1&destination=Caf%C3%A9+Louvre%2C+N%C3%A1rodn%C3%AD+22%2C+Praha+1&travelmode=walking"
      }
    ],
    places: [
      {
        name: "Café Louvre",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Caf%C3%A9+Louvre%2C+N%C3%A1rodn%C3%AD+22%2C+Praha+1"
      },
      {
        name: "EMA Espresso Bar",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=EMA+espresso+bar%2C+Na+Florenci+3%2C+Praha+1"
      }
    ]
  },
  {
    id: "d4-bags",
    dayIndex: 3,
    dateISO: "2027-01-25",
    start: "16:05",
    end: "16:30",
    displayTime: "16:05 – 16:30",
    city: "Prague",
    title: "Collect Luggage at Hotel",
    summary:
      "Ride Metro C (Muzeum → Vyšehrad, 2 stops / 4 min) and pick up stored bags from reception.",
    note: "Activate ONE 90-min PID Lítačka app ticket at 16:05—unlimited stopovers mean this single ticket covers both hotel bag pickup and the airport ride (valid until 17:35)!",
    routes: [
      {
        label: "Transit Route (Café Louvre → Hotel)",
        mode: "transit",
        url: "https://www.google.com/maps/dir/?api=1&origin=Caf%C3%A9+Louvre%2C+N%C3%A1rodn%C3%AD+22%2C+Praha+1&destination=Grand+Hotel+Prague+Towers%2C+Kongresov%C3%A1+1%2C+Praha+4&travelmode=transit"
      }
    ],
    places: [
      {
        name: "Grand Hotel Prague Towers",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Grand+Hotel+Prague+Towers%2C+Kongresov%C3%A1+1%2C+Praha+4"
      }
    ]
  },
  {
    id: "d4-airport-transit",
    dayIndex: 3,
    dateISO: "2027-01-25",
    start: "16:30",
    end: "17:25",
    displayTime: "16:30 – 17:25",
    city: "Prague",
    title: "Transit to Prague Airport (PRG)",
    summary:
      "Ride Metro C (Vyšehrad → Muzeum) → Metro A (Nádraží Veleslavín) → Trolleybus 59 directly to Terminals 1 & 2 (~45–50 min, beats Monday rush-hour traffic).",
    note: "Ride on the same 90-min PID Lítačka app ticket activated at 16:05 (no second ticket needed).",
    routes: [
      {
        label: "Airport Transit Route (Hotel → PRG)",
        mode: "transit",
        url: "https://www.google.com/maps/dir/?api=1&origin=Grand+Hotel+Prague+Towers%2C+Kongresov%C3%A1+1%2C+Praha+4&destination=V%C3%A1clav+Havel+Airport+Prague%2C+Aviatick%C3%A1%2C+Praha+6&travelmode=transit"
      }
    ],
    places: [
      {
        name: "Václav Havel Airport Prague (PRG)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=V%C3%A1clav+Havel+Airport+Prague%2C+Aviatick%C3%A1%2C+Praha+6"
      }
    ]
  },
  {
    id: "d4-departures",
    dayIndex: 3,
    dateISO: "2027-01-25",
    start: "17:25",
    end: "20:10",
    displayTime: "17:25 – 20:10",
    city: "Prague",
    title: "Airport Farewell & Evening Departures",
    summary:
      "Terminals 1 and 2 connect via a 5-minute indoor landside walkway—grab a final drink or coffee together before heading through security.",
    choices: [
      {
        badge: "Schengen · 19:20 Departure",
        title: "Terminal 2",
        detail: "Head through security by ~18:05."
      },
      {
        badge: "Non-Schengen · 20:10 Departure",
        title: "Terminal 1",
        detail: "Clear passport control & security by ~18:30 (gate closes 19:40; strict 40×30×20 cm under-seat bag limit)."
      }
    ],
    note: "Trolleybus 59 stops directly outside both Terminal 1 and Terminal 2.",
    routes: [],
    places: [
      {
        name: "PRG Terminal 2 (Schengen)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Terminal+2%2C+V%C3%A1clav+Havel+Airport+Prague"
      },
      {
        name: "PRG Terminal 1 (Non-Schengen)",
        kind: "map",
        url: "https://www.google.com/maps/search/?api=1&query=Terminal+1%2C+V%C3%A1clav+Havel+Airport+Prague"
      }
    ]
  }
];
