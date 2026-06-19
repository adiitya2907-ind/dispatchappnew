export const manifest = {
  screens: {
    scr_bk8xz6: { name: "Login", route: "/", state: { "authenticated": false }, position: { "x": 160, "y": 220 } },
    scr_is8o9a: { name: "Dashboard", route: "/dashboard", state: { "authenticated": true }, position: { "x": 160, "y": 2200 } },
    scr_brbma2: { name: "Create Dispatch", route: "/dispatch", state: { "authenticated": true }, position: { "x": 160, "y": 4180 } },
    scr_9uu13c: { name: "Track Shipment", route: "/tracking", state: { "authenticated": true }, position: { "x": 1560, "y": 4180 } },
    scr_cbpqpy: { name: "Receive Shipment", route: "/receiving", state: { "authenticated": true }, position: { "x": 160, "y": 6160 } },
    scr_it4mdl: { name: "Inventory", route: "/inventory", state: { "authenticated": true }, position: { "x": 160, "y": 8140 } },
    scr_z736o4: { name: "QR Scanner", route: "/scanner", state: { "authenticated": true }, position: { "x": 1560, "y": 6160 } },
    scr_iqp3eu: { name: "Reports", route: "/reports", state: { "authenticated": true }, position: { "x": 160, "y": 10120 } },
    scr_h6nbkq: { name: "Settings", route: "/settings", state: { "authenticated": true }, position: { "x": 160, "y": 12100 } }
  },
  sections: {
    sec_h4m2kr: { name: "Authentication", x: 0, y: 0, width: 1520, height: 1180 },
    sec_f3u285: { name: "Main Hub", x: 0, y: 1980, width: 1520, height: 1180 },
    sec_ikf1j4: { name: "Outbound Operations", x: 0, y: 3960, width: 2920, height: 1180 },
    sec_u3twey: { name: "Inbound Operations", x: 0, y: 5940, width: 2920, height: 1180 },
    sec_jdaobd: { name: "Inventory Management", x: 0, y: 7920, width: 1520, height: 1180 },
    sec_tf4l7l: { name: "Analytics & Reporting", x: 0, y: 9900, width: 1520, height: 1180 },
    sec_86jjh3: { name: "Settings", x: 0, y: 11880, width: 1520, height: 1180 }
  },
  layers: [
  { kind: "section", id: "sec_h4m2kr", children: [
    { kind: "screen", id: "scr_bk8xz6" }]
  },
  { kind: "section", id: "sec_f3u285", children: [
    { kind: "screen", id: "scr_is8o9a" }]
  },
  { kind: "section", id: "sec_ikf1j4", children: [
    { kind: "screen", id: "scr_brbma2" },
    { kind: "screen", id: "scr_9uu13c" }]
  },
  { kind: "section", id: "sec_u3twey", children: [
    { kind: "screen", id: "scr_cbpqpy" },
    { kind: "screen", id: "scr_z736o4" }]
  },
  { kind: "section", id: "sec_jdaobd", children: [
    { kind: "screen", id: "scr_it4mdl" }]
  },
  { kind: "section", id: "sec_tf4l7l", children: [
    { kind: "screen", id: "scr_iqp3eu" }]
  },
  { kind: "section", id: "sec_86jjh3", children: [
    { kind: "screen", id: "scr_h6nbkq" }]
  }]

};