(() => {
  const SITE_DEMO = {"demo_label": "Multi-modal fare comparator", "demo_preset_only": false, "demo_types": [{"id": "flights", "label": "Flights"}, {"id": "rail", "label": "Rail"}, {"id": "stays", "label": "Stays"}], "demo_items": [{"name": "JFK → LHR · Atlantic Red-Eye", "provider": "Meridian Air · MA 402", "detail": "Nonstop · 6h 55m · Terminal 4 Gate B14", "price": "$486", "meta": "Main Cabin · Carry-on included", "badge": "Nonstop", "types": ["flights"]}, {"name": "ORD → FCO · Mediterranean Direct", "provider": "Aurelia Jet · AJ 118", "detail": "Nonstop · 9h 10m · Terminal 5 Gate M08", "price": "$612", "meta": "Economy Flex · Seat selection", "badge": "Best Value", "types": ["flights"]}, {"name": "BOS → ZRH · Alpine Overnight", "provider": "Helvetia Wings · HW 709", "detail": "1 stop via DUB · 8h 40m · Terminal E Gate E04", "price": "$438", "meta": "Saver Fare · 1h 05m layover", "badge": "Lowest Fare", "types": ["flights"]}, {"name": "PAR → ZRH · Lyria High-Speed", "provider": "EuroRail Express · TGV 9211", "detail": "Direct rail · 4h 04m · Gare de Lyon Track G", "price": "$94", "meta": "2nd Class · Power & Wi-Fi", "badge": "Direct Rail", "types": ["rail"]}, {"name": "ROM → MIL · Freccia Executive", "provider": "Linea Rossa · FR 9624", "detail": "Direct rail · 2h 59m · Roma Termini Track 11", "price": "$78", "meta": "Business Quiet Car · Espresso bar", "badge": "Fastest", "types": ["rail"]}, {"name": "LON → AMS · Channel Direct", "provider": "NorthSea Rail · NS 9142", "detail": "1 transfer via BRU · 4h 42m · St Pancras Track 9", "price": "$116", "meta": "Standard Premier · Light meal", "badge": "Flexible", "types": ["rail"]}, {"name": "Rome Termini Transit Suites", "provider": "Piazza Vault Hotel · 4.9/5", "detail": "Direct station walkway · Early 07:00 check-in", "price": "$174 / night", "meta": "Free cancellation · Lounge pass", "badge": "Rail Access", "types": ["stays"]}, {"name": "Zurich Airport Runway Loft", "provider": "Helvetia Stay · 4.8/5", "detail": "3 min shuttle to Terminal 2 · Soundproof glass", "price": "$210 / night", "meta": "Breakfast from 04:30 · Late checkout", "badge": "Crew Favorite", "types": ["stays"]}, {"name": "London Paddington Aero House", "provider": "Thames Gate Inn · 4.7/5", "detail": "15 min Heathrow Express · Workspace desk", "price": "$188 / night", "meta": "Mobile key · Flexible rate", "badge": "Business Ready", "types": ["stays"]}]};
  const origFetch = window.fetch ? window.fetch.bind(window) : null;
  if (!origFetch) return;

  function buildDemoPayload(urlString) {
    const parsed = new URL(urlString, window.location.origin);
    const validTypes = new Set(SITE_DEMO.demo_types.map((t) => t.id));
    const kind = (parsed.searchParams.get("type") || SITE_DEMO.demo_types[0].id).toLowerCase();
    if (!validTypes.has(kind)) {
      return { status: 400, body: { error: "Choose one of the available demo categories." } };
    }
    const rawQuery = SITE_DEMO.demo_preset_only
      ? ""
      : (parsed.searchParams.get("query") || "").trim().slice(0, 120);
    let items = SITE_DEMO.demo_items.filter((item) => item.types.includes(kind));
    if (rawQuery && !SITE_DEMO.demo_preset_only) {
      const needle = rawQuery.toLowerCase();
      items = [...items].sort((a, b) => {
        const aHit = Object.values(a).join(" ").toLowerCase().includes(needle) ? 0 : 1;
        const bHit = Object.values(b).join(" ").toLowerCase().includes(needle) ? 0 : 1;
        return aHit - bHit;
      });
      items = items.map((item) => ({ ...item, name: `${rawQuery} · ${item.name}` }));
    }
    return {
      status: 200,
      body: {
        demo: true,
        type: kind,
        query: rawQuery,
        label: SITE_DEMO.demo_label,
        results: items.slice(0, 3),
      },
    };
  }

  window.fetch = function staticDemoFetch(input, init) {
    const urlStr = typeof input === "string" ? input : (input && input.url) || "";
    if (/(^|\/)(api\/demo|api\/search)(\?|$)/.test(urlStr)) {
      const res = buildDemoPayload(urlStr);
      return Promise.resolve(
        new Response(JSON.stringify(res.body), {
          status: res.status,
          headers: { "Content-Type": "application/json" },
        })
      );
    }
    return origFetch(input, init);
  };
})();
