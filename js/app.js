/* SofLuv · приложение (собрано build.py из исходников). Исходники — в папке src/ */
(()=>{
/* иконки Lucide (ISC, lucide.dev) — монохромные, цвет берут от текста */
const ICP={"heart": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\"/>", "message-circle": "<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\"/>", "mic": "<path d=\"M12 19v3\"/> <path d=\"M19 10v2a7 7 0 0 1-14 0v-2\"/> <rect x=\"9\" y=\"2\" width=\"6\" height=\"13\" rx=\"3\"/>", "camera": "<path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\"/> <circle cx=\"12\" cy=\"13\" r=\"3\"/>", "flame": "<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\"/>", "calendar-heart": "<path d=\"M12.127 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.125\"/> <path d=\"M14.62 17.8A2.25 2.25 0 1 1 18 14.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z\"/> <path d=\"M16 2v3\"/> <path d=\"M3 9h18\"/> <path d=\"M8 2v3\"/>", "map-pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/> <circle cx=\"12\" cy=\"10\" r=\"3\"/>", "flower-2": "<path d=\"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1\"/> <circle cx=\"12\" cy=\"8\" r=\"2\"/> <path d=\"M12 10v12\"/> <path d=\"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5\"/> <path d=\"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5\"/>", "gem": "<path d=\"M10.5 3 8 9l4 13 4-13-2.5-6\"/> <path d=\"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z\"/> <path d=\"M2 9h20\"/>", "shirt": "<path d=\"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23\"/>", "footprints": "<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0\"/> <path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0\"/> <path d=\"M16 17h4\"/> <path d=\"M4 13h4\"/>", "spray-can": "<path d=\"m12 19 8-3\"/> <path d=\"M14 6h-2\"/> <path d=\"M18 8.172V5a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3.172\"/> <path d=\"m20 11-8 3\"/> <path d=\"M20 20a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-9a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3z\"/> <path d=\"M4 10h.01\"/> <path d=\"M4 2h.01\"/> <path d=\"M4 6h.01\"/> <path d=\"M8 4h.01\"/> <path d=\"M8 8h.01\"/>", "candy": "<path d=\"M10 7v10.9\"/> <path d=\"M14 6.1V17\"/> <path d=\"M16 7V3a1 1 0 0 1 1.707-.707 2.5 2.5 0 0 0 2.152.717 1 1 0 0 1 1.131 1.131 2.5 2.5 0 0 0 .717 2.152A1 1 0 0 1 21 8h-4\"/> <path d=\"M16.536 7.465a5 5 0 0 0-7.072 0l-2 2a5 5 0 0 0 0 7.07 5 5 0 0 0 7.072 0l2-2a5 5 0 0 0 0-7.07\"/> <path d=\"M8 17v4a1 1 0 0 1-1.707.707 2.5 2.5 0 0 0-2.152-.717 1 1 0 0 1-1.131-1.131 2.5 2.5 0 0 0-.717-2.152A1 1 0 0 1 3 16h4\"/>", "coffee": "<path d=\"M10 2v2\"/> <path d=\"M14 2v2\"/> <path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\"/> <path d=\"M6 2v2\"/>", "gift": "<path d=\"M12 7v14\"/> <path d=\"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8\"/> <path d=\"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5\"/> <rect x=\"3\" y=\"7\" width=\"18\" height=\"4\" rx=\"1\"/>", "plane": "<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2\"/>", "car": "<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\"/> <circle cx=\"7\" cy=\"17\" r=\"2\"/> <path d=\"M9 17h6\"/> <circle cx=\"17\" cy=\"17\" r=\"2\"/>", "trophy": "<path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\"/> <path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\"/> <path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\"/> <path d=\"M4 22h16\"/> <path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\"/> <path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\"/>", "gamepad-2": "<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\"/> <line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\"/> <line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\"/> <line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\"/> <path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5\"/>", "tag": "<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\"/> <circle cx=\"7.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>", "music": "<path d=\"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19\"/> <circle cx=\"18\" cy=\"16\" r=\"3\"/> <circle cx=\"6\" cy=\"19\" r=\"3\"/>", "clapperboard": "<path d=\"m12.296 3.464 3.02 3.956\"/> <path d=\"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z\"/> <path d=\"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/> <path d=\"m6.18 5.276 3.1 3.899\"/>", "palette": "<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\"/> <circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/> <circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"/> <circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/> <circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>", "cake": "<path d=\"M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8\"/> <path d=\"M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1\"/> <path d=\"M2 21h20\"/> <path d=\"M7 8v3\"/> <path d=\"M12 8v3\"/> <path d=\"M17 8v3\"/> <path d=\"M7 4h.01\"/> <path d=\"M12 4h.01\"/> <path d=\"M17 4h.01\"/>", "building-2": "<path d=\"M10 12h4\"/> <path d=\"M10 8h4\"/> <path d=\"M14 21v-3a2 2 0 0 0-4 0v3\"/> <path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\"/> <path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\"/>", "hand-heart": "<path d=\"M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16\"/> <path d=\"m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95\"/> <path d=\"m2 15 6 6\"/> <path d=\"m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91\"/>", "life-buoy": "<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"m4.93 4.93 4.24 4.24\"/> <path d=\"m14.83 9.17 4.24-4.24\"/> <path d=\"m14.83 14.83 4.24 4.24\"/> <path d=\"m9.17 14.83-4.24 4.24\"/> <circle cx=\"12\" cy=\"12\" r=\"4\"/>", "ban": "<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"M4.929 4.929 19.07 19.071\"/>", "leaf": "<path d=\"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20\"/> <path d=\"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13\"/>", "utensils": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\"/> <path d=\"M7 2v20\"/> <path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7\"/>", "ruler": "<path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\"/> <path d=\"m14.5 12.5 2-2\"/> <path d=\"m11.5 9.5 2-2\"/> <path d=\"m8.5 6.5 2-2\"/> <path d=\"m17.5 15.5 2-2\"/>", "bell": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/> <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>", "sparkles": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"/> <path d=\"M20 2v4\"/> <path d=\"M22 4h-4\"/> <circle cx=\"4\" cy=\"20\" r=\"2\"/>", "settings": "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"/> <circle cx=\"12\" cy=\"12\" r=\"3\"/>", "chevron-down": "<path d=\"m6 9 6 6 6-6\"/>", "chevron-right": "<path d=\"m9 18 6-6-6-6\"/>", "link": "<path d=\"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13\"/> <path d=\"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11\"/> <path d=\"m9 15 6-6\"/>", "qr-code": "<rect width=\"5\" height=\"5\" x=\"3\" y=\"3\" rx=\"1\"/> <rect width=\"5\" height=\"5\" x=\"16\" y=\"3\" rx=\"1\"/> <rect width=\"5\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"/> <path d=\"M21 16h-3a2 2 0 0 0-2 2v3\"/> <path d=\"M21 21v.01\"/> <path d=\"M12 7v3a2 2 0 0 1-2 2H7\"/> <path d=\"M3 12h.01\"/> <path d=\"M12 3h.01\"/> <path d=\"M12 16v.01\"/> <path d=\"M16 12h1\"/> <path d=\"M21 12v.01\"/> <path d=\"M12 21v-1\"/>", "user-plus": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/> <circle cx=\"9\" cy=\"7\" r=\"4\"/> <line x1=\"19\" x2=\"19\" y1=\"8\" y2=\"14\"/> <line x1=\"22\" x2=\"16\" y1=\"11\" y2=\"11\"/>", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/> <path d=\"M16 3.128a4 4 0 0 1 0 7.744\"/> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/> <circle cx=\"9\" cy=\"7\" r=\"4\"/>", "cloud-sun": "<path d=\"M12 2v2\"/> <path d=\"m4.93 4.93 1.41 1.41\"/> <path d=\"M20 12h2\"/> <path d=\"m19.07 4.93-1.41 1.41\"/> <path d=\"M15.947 12.65a4 4 0 0 0-5.925-4.128\"/> <path d=\"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"M12 6v6l4 2\"/>", "moon": "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/>", "smile": "<path d=\"M15 10V9\"/> <path d=\"M16.472 15a6 6 0 0 1-8.943 0\"/> <path d=\"M9 10V9\"/> <circle cx=\"12\" cy=\"12\" r=\"10\"/>", "bird": "<path d=\"M16 7h.01\"/> <path d=\"M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20\"/> <path d=\"m20 7 2 .5-2 .5\"/> <path d=\"M10 18v3\"/> <path d=\"M14 17.75V21\"/> <path d=\"M7 18a6 6 0 0 0 3.84-10.61\"/>", "lightbulb": "<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\"/> <path d=\"M9 18h6\"/> <path d=\"M10 22h4\"/>", "droplet": "<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7\"/>", "lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>", "log-out": "<path d=\"m16 17 5-5-5-5\"/> <path d=\"M21 12H9\"/> <path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/>", "circle-help": "<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\"/> <path d=\"M12 17h.01\"/>", "key-round": "<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/> <circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>", "trash-2": "<path d=\"M10 11v6\"/> <path d=\"M14 11v6\"/> <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/> <path d=\"M3 6h18\"/> <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>", "plus": "<path d=\"M5 12h14\"/> <path d=\"M12 5v14\"/>", "check": "<path d=\"M20 6 9 17l-5-5\"/>", "x": "<path d=\"M18 6 6 18\"/> <path d=\"m6 6 12 12\"/>", "arrow-up": "<path d=\"m5 12 7-7 7 7\"/> <path d=\"M12 19V5\"/>", "play": "<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/>", "star": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\"/>", "sticky-note": "<path d=\"M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z\"/> <path d=\"M15 3v5a1 1 0 0 0 1 1h5\"/>", "book-heart": "<path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\"/> <path d=\"M8.62 9.8A2.25 2.25 0 1 1 12 6.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z\"/>", "navigation": "<path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\"/>", "heart-handshake": "<path d=\"M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762\"/>", "rotate-ccw": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/> <path d=\"M3 3v5h5\"/>", "share-2": "<circle cx=\"18\" cy=\"5\" r=\"3\"/> <circle cx=\"6\" cy=\"12\" r=\"3\"/> <circle cx=\"18\" cy=\"19\" r=\"3\"/> <line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\"/> <line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\"/>", "copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/> <path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>", "wand-sparkles": "<path d=\"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72\"/> <path d=\"m14 7 3 3\"/> <path d=\"M5 6v4\"/> <path d=\"M19 14v4\"/> <path d=\"M10 2v2\"/> <path d=\"M7 8H3\"/> <path d=\"M21 16h-4\"/> <path d=\"M11 3H9\"/>", "calendar": "<path d=\"M8 2v3\"/> <path d=\"M16 2v3\"/> <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/> <path d=\"M3 9h18\"/>", "hourglass": "<path d=\"M5 22h14\"/> <path d=\"M5 2h14\"/> <path d=\"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22\"/> <path d=\"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2\"/>", "image": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/> <circle cx=\"9\" cy=\"9\" r=\"2\"/> <path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"/>", "pause": "<rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /> <rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" />", "chevron-left": "<path d=\"m15 18-6-6 6-6\" />", "arrow-up-right": "<path d=\"M7 7h10v10\" /> <path d=\"M7 17 17 7\" />", "send": "<path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\" /> <path d=\"M20.7 3.3 9.34 14.66\" />", "wallet": "<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\" /> <path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\" />", "map": "<path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\" /> <path d=\"M15 5.764v15\" /> <path d=\"M9 3.236v15\" />", "user-round": "<circle cx=\"12\" cy=\"8\" r=\"5\" /> <path d=\"M20 21a8 8 0 0 0-16 0\" />", "images": "<path d=\"m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16\" /> <path d=\"M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2\" /> <circle cx=\"13\" cy=\"7\" r=\"1\" fill=\"currentColor\" /> <rect x=\"8\" y=\"2\" width=\"14\" height=\"14\" rx=\"2\" />", "droplets": "<path d=\"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05\" /> <path d=\"M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97\" />", "zap": "<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\" />", "calendar-days": "<path d=\"M8 2v3\" /> <path d=\"M16 2v3\" /> <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /> <path d=\"M3 9h18\" /> <path d=\"M8 13h.01\" /> <path d=\"M12 13h.01\" /> <path d=\"M16 13h.01\" /> <path d=\"M8 17h.01\" /> <path d=\"M12 17h.01\" /> <path d=\"M16 17h.01\" />", "pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /> <path d=\"m15 5 4 4\" />", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 2v2\" /> <path d=\"M12 20v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"m17.66 17.66 1.41 1.41\" /> <path d=\"M2 12h2\" /> <path d=\"M20 12h2\" /> <path d=\"m6.34 17.66-1.41 1.41\" /> <path d=\"m19.07 4.93-1.41 1.41\" />", "x-circle": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m15 9-6 6\" /> <path d=\"m9 9 6 6\" />", "mail": "<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" /> <rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" />", "image-plus": "<path d=\"M16 5h6\" /> <path d=\"M19 2v6\" /> <path d=\"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5\" /> <path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" /> <circle cx=\"9\" cy=\"9\" r=\"2\" />", "sparkle": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" />", "flower": "<circle cx=\"12\" cy=\"12\" r=\"3\" /> <path d=\"M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5\" /> <path d=\"M12 7.5V9\" /> <path d=\"M7.5 12H9\" /> <path d=\"M16.5 12H15\" /> <path d=\"M12 16.5V15\" /> <path d=\"m8 8 1.88 1.88\" /> <path d=\"M14.12 9.88 16 8\" /> <path d=\"m8 16 1.88-1.88\" /> <path d=\"M14.12 14.12 16 16\" />", "smile-plus": "<path d=\"M13.267 2.08a10 10 0 1 0 8.653 8.653\" /> <path d=\"M15 10V9\" /> <path d=\"M16 5h6\" /> <path d=\"M16.472 15a6 6 0 0 1-8.943 0\" /> <path d=\"M19 2v6\" /> <path d=\"M9 10V9\" />", "sliders-horizontal": "<path d=\"M10 5H3\" /> <path d=\"M12 19H3\" /> <path d=\"M14 3v4\" /> <path d=\"M16 17v4\" /> <path d=\"M21 12h-9\" /> <path d=\"M21 19h-5\" /> <path d=\"M21 5h-7\" /> <path d=\"M8 10v4\" /> <path d=\"M8 12H3\" />", "battery-low": "<path d=\"M22 14v-4\" /> <path d=\"M6 14v-4\" /> <rect x=\"2\" y=\"6\" width=\"16\" height=\"12\" rx=\"2\" />", "frown": "<path d=\"M15 10V9\" /> <path d=\"M9 10V9\" /> <path d=\"M9 16a5 5 0 0 1 6 0\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />", "laugh": "<path d=\"M15 10V9\" /> <path d=\"M7.084 14.302a5.12 5.12 0 0 0 9.833 0 .24.24 0 0 0-.235-.302H7.32a.24.24 0 0 0-.235.302\" /> <path d=\"M9 10V9\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />", "meh": "<path d=\"M15 10V9\" /> <path d=\"M8 16h8\" /> <path d=\"M9 10V9\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />", "annoyed": "<path d=\"M14 10h2\" /> <path d=\"M8 10h2\" /> <path d=\"M8 16h8\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />", "cloud-rain": "<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\" /> <path d=\"M16 14v6\" /> <path d=\"M8 14v6\" /> <path d=\"M12 16v6\" />", "send-horizontal": "<path d=\"M22 12H6\" /> <path d=\"M3.1 5.43a1 1 0 0 1 1.28-1.35l17 7a1 1 0 0 1 0 1.84l-17 7a1 1 0 0 1-1.28-1.35l2.5-5.28a3 3 0 0 0 0-2.58z\" />", "file-text": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" />", "shield": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" />", "minus": "<path d=\"M5 12h14\" />", "check-check": "<path d=\"M18 6 7 17l-5-5\" /> <path d=\"m22 10-7.5 7.5L13 16\" />", "download": "<path d=\"M12 15V3\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <path d=\"m7 10 5 5 5-5\" />", "share": "<path d=\"M12 2v13\" /> <path d=\"m16 6-4-4-4 4\" /> <path d=\"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8\" />", "clock-3": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 6v6h4\" />", "undo-2": "<path d=\"M9 14 4 9l5-5\" /> <path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11\" />", "loader-circle": "<path d=\"M21 12a9 9 0 1 1-6.219-8.56\" />"};
const ic=(n,c)=>`<svg class="ic${c?' '+c:''}" viewBox="0 0 24 24" aria-hidden="true">${ICP[n]||''}</svg>`;
window.ic=ic;

/* ======================================================================
   SofLuv · шейдер. Всё рисуется кодом:
   - светлый фон онбординга (пастельные размытые пятна + зерно)
   - комнаты из «пухлых» матовых форм (2D SDF + псевдо-объём)
   - материя (малыш): жидкость в невесомости — моды поверхности, капли,
     кайма, ядро партнёра, материал стихии, искры тока
   - яйцо из жидкого стекла, облака ответов теста
   ====================================================================== */
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

const FS=`precision highp float;
uniform vec2 uRes,uZA,uZB;uniform float uDay;uniform vec3 uSk[4];uniform vec2 uWx,uCv;uniform float uDirt,uFoam;uniform vec4 uGR[8],uGP[8];uniform vec4 uHT[8];uniform vec4 uFP[6];uniform float uNeck;uniform float uT,uAsp,uCam,uD,uFY,uZoom,uDim,uOb,uDark;
uniform vec4 uObP[3];uniform vec3 uObC[3];
uniform vec4 uOrb[5];uniform vec3 uOrbC[5];
uniform vec2 uP,uM2,uM3,uLook,uLDir;uniform vec3 uStr,uPoke,uLC;uniform vec4 uDrop[5];
uniform vec3 uEyeC,uShp;uniform float uEyeS,uLid,uWave,uTailA,uLimbs,uDarkB;uniform vec2 uPad;
uniform float uR,uM0,uRot,uForm,uBlur,uEyeA,uBlink,uExpr,uBlush,uApp,uAppW,uHead,uMat,uSpark,uGlow,uVis,uCoreA,uSleepZ;
uniform vec3 uBA,uBB,uCore,uRimA,uRimB;
uniform vec4 uEgg,uEggPalm,uEggPalm2;uniform float uEggW,uEggH,uEggLiq;
float hash(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.03+7.1)*.3+vn(p*4.1+3.7)*.15;}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float fill(float d,float w){return 1.-smoothstep(-w,w,d);}
vec3 scr(vec3 c,vec3 l){return 1.-(1.-c)*(1.-clamp(l,0.,1.));}
float eout(float t){return 1.-pow(1.-clamp(t,0.,1.),3.);}
float sdRB(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float dot2(vec2 v){return dot(v,v);}
float sdHeart(vec2 p){p.x=abs(p.x);if(p.y+p.x>1.)return sqrt(dot2(p-vec2(.25,.75)))-sqrt(2.)/4.;return sqrt(min(dot2(p-vec2(0.,1.)),dot2(p-.5*max(p.x+p.y,0.))))*sign(p.x-p.y);}
float sdCap(vec2 p,float h,float r){p.y-=clamp(p.y,-h,h);return length(p)-r;}
float sdTri(vec2 p,vec2 q){p.x=abs(p.x);vec2 a=p-q*clamp(dot(p,q)/dot(q,q),0.,1.);vec2 b=p-q*vec2(clamp(p.x/q.x,0.,1.),1.);float s=-sign(q.y);
 vec2 d=min(vec2(dot(a,a),s*(p.x*q.y-p.y*q.x)),vec2(dot(b,b),s*(p.y-q.y)));return -sqrt(d.x)*sign(d.y);}

/* «пухлый» матовый объём: d — SDF, g — градиент, r — радиус скругления */
vec3 puffy(vec3 base,float d,vec2 g,float r,vec3 lc,float on,float spec){
 float t=clamp(-d/r,0.,1.);float s=1.-t;
 vec2 gn=normalize(g+1e-5);vec3 n=normalize(vec3(gn*s/max(sqrt(1.-s*s),.12),1.));
 vec3 L=normalize(vec3(-.45,.75,.65));float dif=max(dot(n,L),0.);
 float wrap=dot(n,L)*.5+.5;
 vec3 col=base*(.62+.38*wrap)+base*.12*dif;
 col=mix(col,col*vec3(.9,.88,.96),(1.-wrap)*.5);                // холодная тень
 col+=vec3(1.)*spec*pow(max(dot(reflect(-L,n),vec3(0.,0.,1.)),0.),18.)*.5;
 col+=base*.18*pow(1.-n.z,2.);                                   // подповерхностный край
 col+=lc*on*.12*max(n.x*.5+n.y*.2,0.);
 return col;}

/* ---------- небо пары: две половины цвета, время суток, погода ---------- */
vec4 dayW(float d){float n=1.-smoothstep(0.,.4,d),dw=smoothstep(.6,1.,d),sw=smoothstep(.4,.6,d)*(1.-dw);return vec4(n,max(0.,1.-n-sw-dw),sw,dw);}
vec3 skyCol(vec2 p){
 float k=smoothstep(uD*.15,uD*.85,p.x);
 vec3 top=mix(uSk[0],uSk[2],k),bot=mix(uSk[1],uSk[3],k);
 float lx=p.x-uD*floor(p.x/uD+.5);
 vec3 c=mix(bot,top,smoothstep(-1.2,1.1,p.y*.85-lx*.5));
 vec2 b=vec2(lx+.55,p.y-.6);c=mix(c,mix(top,vec3(1.),.4),.38*exp(-dot(b,b)/.45));
 // канвас половины: мягкие формы на фоне
 float cv=k<.5?uCv.x:uCv.y;float ca=smoothstep(0.,.3,abs(k-.5));
 if(cv>.5&&ca>.01){vec3 li=mix(top,vec3(1.),.45),dk=mix(bot,vec3(0.,0.,.1),.12);float t=uT;vec2 u=vec2(lx,p.y);
  if(cv<1.5){ // пятна
   c=mix(c,li,ca*.32*(1.-smoothstep(-.3,.3,length(u-vec2(-.42+.06*sin(t*.09),.52+.05*cos(t*.07)))-.4)));
   c=mix(c,dk,ca*.22*(1.-smoothstep(-.35,.35,length(u-vec2(.5+.06*cos(t*.08),-.45+.04*sin(t*.06)))-.5)));
   c=mix(c,li,ca*.2*(1.-smoothstep(-.18,.18,length(u-vec2(.4+.04*sin(t*.11),.66))-.16)));}
  else if(cv<2.5){ // волны
   for(int i=0;i<3;i++){float fi=float(i);float y=-.32-fi*.22+.05*sin(u.x*2.2+t*.25+fi*1.7)+.03*sin(u.x*5.+fi);c=mix(c,mix(li,dk,fi/2.),ca*(.32+fi*.1)*smoothstep(.03,-.03,u.y-y));}}
  else if(cv<3.5){ // кольца вокруг малыша
   float r=length(u-vec2(0.,-.02));for(int i=0;i<4;i++){float fi=float(i);c=mix(c,li,ca*(.22-fi*.04)*(1.-smoothstep(.006,.02,abs(r-.42-fi*.24-.01*sin(t*.6+fi)))));}}
  else if(cv<4.5){ // арка
   vec2 a=u-vec2(0.,-.14);float ad=min(sdRB(a-vec2(0.,-.25),vec2(.36,.45),0.),length(a-vec2(0.,.2))-.36);c=mix(c,li,ca*.45*(1.-smoothstep(-.02,.02,ad)));
   c=mix(c,dk,ca*.25*(1.-smoothstep(-.02,.02,abs(ad+.0)-.004))*0.);}
  else{ // горошек
   vec2 g=u*7.+vec2(0.,t*.05);vec2 f=fract(g)-.5;float h=step(.5,fract((floor(g.x)+floor(g.y))*.5));c=mix(c,li,ca*.3*(1.-smoothstep(.07,.11,length(f)))*(.4+.6*smoothstep(-1.,.6,u.y)));}}
 vec4 W=dayW(uDay);
 vec3 su=mix(c*vec3(.86,.8,1.),vec3(1.,.6,.48),smoothstep(.5,-1.,p.y)*.6),ev=c*vec3(.6,.54,.86)+vec3(.03,.02,.09),ni=mix(c*.2,vec3(.035,.045,.12),.62);
 return c*W.w+su*W.z+ev*W.y+ni*W.x;}
vec3 sky(vec2 p){
 vec3 c=skyCol(p);vec4 W=dayW(uDay);
 // звёзды ночью: мягкие, мерцают
 float st=W.x+.35*W.y;if(st>.01){vec2 g=p*26.;vec2 ce=floor(g);float h=hash(ce);vec2 f=fract(g)-.5-(vec2(hash(ce+1.),hash(ce+2.))-.5)*.6;
  c+=vec3(1.,.97,.9)*st*step(.9,h)*(1.-smoothstep(.0,.05,length(f)-.012))*(.5+.5*sin(uT*1.4+h*60.))*smoothstep(-.5,.4,p.y);}
 // погода своей половины: здесь только настроение света, сами снег/дождь/облака — отдельный лёгкий слой (wx.js)
 float k=smoothstep(uD*.15,uD*.85,p.x);float ty=k<.5?uWx.x:uWx.y;float wa=smoothstep(0.,.3,abs(k-.5));
 if(ty>.5&&wa>.01){
  if(ty<1.5)c=mix(c,c*vec3(.96,.98,1.03)+vec3(.04),.5*wa);                                   // снег: светлее, прохладнее
  else if(ty<2.5)c=mix(c,c*vec3(.8,.85,.95)+vec3(.02,.03,.06),.55*wa);                       // дождь: холоднее, приглушённо
  else if(ty>6.5&&ty<7.5)c=mix(c,c*vec3(.62,.64,.78)+vec3(.02,.02,.06),.6*wa);               // гроза: темнее
  else if(ty>4.5&&ty<5.5)c=mix(c,mix(c,vec3(.93,.94,.98),.3),.6*wa);                         // облака: мягче
  else if(ty>5.5&&ty<6.5)c=mix(c,vec3(.9,.91,.95),.3*smoothstep(.9,-.9,p.y)*wa);             // туман
  else if(ty>7.5){vec2 s=p-vec2(-.55+uD*floor(p.x/uD+.5),.85);c=scr(c,vec3(1.,.84,.6)*.32*exp(-dot(s,s)/.5)*wa);} // солнце
 }
 return c;}
/* ---------- фон онбординга: белый, пастельные пятна ---------- */
vec3 obBG(vec2 p){
 vec3 c=mix(vec3(.965,.962,.98),vec3(.985,.982,.99),smoothstep(-1.,1.,p.y));
 for(int k=0;k<3;k++){vec4 b=uObP[k];float fk=float(k);vec2 bp=b.xy+.05*vec2(sin(uT*.21+fk*2.),cos(uT*.17+fk));vec2 d=(p-bp)/b.z;c=mix(c,uObC[k],b.w*exp(-dot(d,d)));}
 return c;}

/* ---------- облака ответов (мягкие, с хроматикой) ---------- */
vec3 orbs(vec3 c,vec2 p){
 for(int i=0;i<5;i++){vec4 o=uOrb[i];if(o.w<.003)continue;vec2 d=p-o.xy;float fi=float(i);
  d*=1.+.08*sin(atan(d.y,d.x)*2.+uT*.7+fi*1.3);float r=length(d)/o.z;
  vec3 oc=uOrbC[i];
  c=mix(c,oc*.97,o.w*.92*exp(-r*r*1.15));
  c=mix(c,mix(oc,vec3(1.),.2),o.w*.35*exp(-r*r*4.));
  c+=vec3(.3,-.05,.35)*o.w*.06*exp(-pow(r-1.,2.)*6.);}
 return c;}

/* ---------- материя ---------- */
float matter(vec2 q,float t){
 float a=atan(q.y,q.x+1e-5);
 vec2 s=vec2(q.x*.92*(1.+.05*q.y),q.y*1.05+.02);
 float rr=1.+uM0+uM2.x*cos(2.*a)+uM2.y*sin(2.*a)+uM3.x*cos(3.*a)+uM3.y*sin(3.*a);
 float d=length(s)-rr;
 d=smax(d,-q.y-.86,.3);                                          // мягкое плоское дно, как у моти
 float fo=uForm*step(.5,uForm);
 // форма стихии: огонь — язычок пламени, вода — волнистый низ, воздух — облачные бугорки
 if(uShp.x>.01){float fl=1e3;for(int k=0;k<3;k++){float fk=float(k)-1.;vec2 f=q-vec2(fk*.36,.72-abs(fk)*.12);f.x+=.04*sin(t*3.1+fk*2.+q.y*6.)*smoothstep(-.1,.4,f.y);float h=.34-abs(fk)*.1;fl=min(fl,sdTri(vec2(f.x,h+.12-f.y),vec2(.17,h))-.07);}d=mix(d,smin(d,fl,.2),uShp.x*uForm);}
 if(uShp.y>.01){d=smax(d,-q.y-1.05,.2);d+=uShp.y*uForm*smoothstep(-.45,-1.,q.y)*.07*sin(q.x*10.+t*2.);}
 if(uShp.z>.01)d-=uShp.z*uForm*.07*max(0.,sin(a*6.+.6))*smoothstep(-.2,.6,q.y);
 if(fo>.01&&uLimbs>.5){
  // пушистый контур
  d+=fo*(.012*(vn(vec2(a*7.,1.3))-.5)+.005*sin(a*38.));
  // лапки снизу
  vec2 f1=q-vec2(-.33,-.9-uPad.x),f2=q-vec2(.33,-.9-uPad.y);
  float ft=min(length(f1/vec2(.21,.13))-1.,length(f2/vec2(.21,.13))-1.)*.13;d=smin(d,ft,.07);
  // ручки
  vec2 a1=rot(.5+uWave*.9)*(q-vec2(-.9,-.32)),a2=rot(-.5)*(q-vec2(.9,-.32));
  float ar=min(length(a1/vec2(.13,.2))-1.,length(a2/vec2(.13,.2))-1.)*.13;d=smin(d,ar,.08);
  // хвостик
  if(uApp>.5){float tl;float w=uTailA;
   if(uApp<1.5){vec2 tp=rot(w*.4)*(q-vec2(.75,-.6));vec2 c1=vec2(.32,.2),c2=vec2(.42,.6);float a0=sdCap(rot(-.9)*(tp-vec2(.16,.1)),.14,.075),a1b=sdCap(rot(-.15)*(tp-c1-vec2(.04,.17)),.16,.07);tl=smin(a0,a1b,.06);tl=smin(tl,length(tp-c2-vec2(0.,.08))-.09,.05);}
   else if(uApp<2.5){vec2 tp=rot(w*1.)*(q-vec2(.82,-.55));tl=sdCap(rot(-.7)*(tp-vec2(.14,.1)),.13,.07);}
   else if(uApp<3.5){vec2 tp=rot(w*.5)*(q-vec2(.85,-.62));tl=min(sdCap(rot(-1.)*(tp-vec2(.12,.05)),.1,.05),sdCap(rot(-1.4)*(tp-vec2(.14,-.02)),.1,.05));}
   else{vec2 tp=rot(w*.5)*(q-vec2(.8,-.75));tl=sdCap(rot(-1.25)*(tp-vec2(.2,.05)),.2,.1);}
   d=smin(d,tl,.06);}
 }
 float uf=1.-uForm;
 if(uf>.01)d+=uf*(fbm(q*1.5+vec2(t*.25,-t*.2))-.5)*.75;
 // уши/хохолок по зверю
 if(uAppW>.01){float ap=1e3,k2=.16;
  if(uApp<1.5){vec2 e=rot(-.35)*(q-vec2(-.55,.74));vec2 f=rot(.35)*(q-vec2(.55,.74));ap=min(sdTri(vec2(e.x,.46-e.y),vec2(.28,.48))-.09,sdTri(vec2(f.x,.46-f.y),vec2(.28,.48))-.09);}
  else if(uApp<2.5){float fl=.1*sin(t*2.)+uM2.x*2.;vec2 e=rot(.45+fl)*(q-vec2(-.82,.36));vec2 f=rot(-.45-fl)*(q-vec2(.82,.36));ap=min((length(e/vec2(.2,.38))-1.)*.2,(length(f/vec2(.2,.38))-1.)*.2);k2=.11;}
  else if(uApp<3.5){for(int i=0;i<3;i++){float fi=float(i)-1.;vec2 e=rot(fi*.45+.1*sin(t*2.2+fi)-uM2.y)*(q-vec2(fi*.13,.92-abs(fi)*.05));ap=min(ap,sdTri(vec2(e.x,.34-e.y),vec2(.07,.34))-.04);}k2=.09;}
  else{ap=min(length(q-vec2(-.6,.8))-.16,length(q-vec2(.6,.8))-.16);k2=.1;}
  d=mix(d,smin(d,ap,k2),uAppW*uForm);}
 vec2 pk=q-uPoke.xy;d+=uPoke.z*.25*exp(-dot(pk,pk)/.08);
 return d;}
vec2 toQ(vec2 p){
 vec2 g=p-uP;vec2 dir=uStr.xy;float e=uStr.z;
 float a=dot(g,dir);vec2 pe=g-a*dir;g=a*dir/(1.+e)+pe*sqrt(1.+e);  // вытягивание вдоль скорости (объём сохраняется)
 vec2 q=rot(-uRot)*g/uR;return q;}
float matterW(vec2 p,float t){
 float d=matter(toQ(p),t);
 for(int i=0;i<5;i++){vec4 dr=uDrop[i];if(dr.z<.002)continue;float dd=(length(p-dr.xy)-dr.z)/uR;d=smin(d,dd,.32);}
 return d;}

/* ---------- малыш: чистый мягкий объём, свет сверху-слева, крупные глаза ---------- */
float aSoft(float d,float pr){return 1.-smoothstep(-.035-pr,.03+pr,d);}
vec3 accTone(vec3 col,vec2 q,vec2 c0,float t){vec3 o=mix(col*.86,mix(col,vec3(1.),.35),smoothstep(-.2,.25,dot(q-c0,normalize(vec2(-.55,.75)))));return o+(hash(q*400.+fract(t*2.)*17.)-.5)*.06;}
vec3 accHead(vec3 c,vec2 q,float pr,float ea,float t){
 if(uHead<.5)return c;float hd=1e3;vec3 hc=vec3(1.);vec2 c0=vec2(0.,1.);
 if(uHead<1.5){ // нимб: мягкое светящееся кольцо
  vec2 h=vec2(q.x/.55,(q.y-1.22-.03*sin(t*1.5))/.12);float r=length(h);c=scr(c,vec3(1.,.9,.6)*.5*exp(-pow((r-1.)*2.2,2.))*ea);hd=(abs(r-1.)-.16)*.1;hc=vec3(1.,.93,.66);c0=vec2(0.,1.22);}
 else if(uHead<2.5){ // бантик: два мягких лепестка
  vec2 e=rot(.28)*(q-vec2(.5,.86));hd=min(length((e-vec2(-.15,0.))/vec2(.16,.11))-1.,length((e-vec2(.15,0.))/vec2(.16,.11))-1.)*.11;hd=min(hd,length(e)-.06);hc=vec3(1.,.55,.72);c0=vec2(.5,.86);}
 else if(uHead<3.5){ // бутон-росток
  vec2 s0=q-vec2(.05,.95);float stem=sdCap(rot(-.15)*(s0-vec2(0.,.12)),.12,.022);float leaf=length(rot(.9)*(s0-vec2(.13,.14))/vec2(.13,.06))-1.;leaf*=.06;
  float bud=length((s0-vec2(-.02,.3))/vec2(.11,.13))-1.;bud*=.11;
  c=mix(c,accTone(vec3(.42,.78,.5),q,s0,t),aSoft(min(stem,leaf),pr)*ea);hd=bud;hc=vec3(1.,.62,.72);c0=vec2(-.02,1.25);}
 else if(uHead<4.5){ // шапочка: мягкий купол + помпон
  float cap=max(length((q-vec2(0.,.6))/vec2(.88,.62))-1.,.52-q.y)*.45;float pom=length(q-vec2(0.,1.27))-.15;
  c=mix(c,accTone(vec3(1.,.55,.5),q,vec2(0.,.9),t),aSoft(cap,pr)*ea);
  c=mix(c,accTone(vec3(.95,.48,.45),q,vec2(0.,.55),t),aSoft(max(cap,abs(q.y-.58)-.09),pr)*ea);
  hd=pom;hc=vec3(1.,.96,.93);c0=vec2(0.,1.27);}
 else if(uHead<5.5){ // наушники: мягкая дуга и подушки
  float band=max(abs(length((q-vec2(0.,.12))/vec2(1.04,1.))-1.)-.05,.2-q.y);c=mix(c,accTone(vec3(.94,.94,.98),q,vec2(0.,1.1),t),aSoft(band,pr)*ea);
  hd=min(length((q-vec2(-1.,.12))/vec2(.14,.24))-1.,length((q-vec2(1.,.12))/vec2(.14,.24))-1.)*.14;hc=vec3(.72,.66,1.);c0=vec2(0.,.4);}
 else if(uHead<6.5){ // корона: три мягких зубца
  vec2 k=(q-vec2(0.,1.12))/1.15;float base=sdRB(k,vec2(.34,.07),.05);float tth=1e3;for(int i=0;i<3;i++){float fi=float(i)-1.;tth=min(tth,length((k-vec2(fi*.24,.14+.04*(1.-abs(fi))))/vec2(.09,.14))-1.);}
  hd=min(base,tth*.09);hc=vec3(1.,.84,.45);c0=vec2(0.,1.1);c=scr(c,vec3(1.,.85,.5)*.25*exp(-max(hd,0.)*20.)*ea);}
 else{ // звёздочка-заколка
  vec2 k=rot(.3)*(q-vec2(.55,.8));float a=atan(k.y,k.x);float r=length(k);hd=r-(.1+.05*cos(a*5.));hc=vec3(1.,.9,.5);c0=vec2(.55,.8);c=scr(c,vec3(1.,.9,.6)*.35*exp(-max(hd,0.)*18.)*ea*(.7+.3*sin(t*3.)));}
 return mix(c,accTone(hc,q,c0,t),aSoft(hd,pr)*ea);}
vec3 accNeck(vec3 c,vec2 q,float pr,float ea,float d){
 if(uNeck<.5)return c;
 if(uNeck<1.5){ // шарфик: мягкая лента + хвостик
  float y0=-.3+.04*q.x;float sc=max(abs(q.y-y0)-.11,d-.03);float tail=sdRB(rot(-.12)*(q-vec2(.4,-.58)),vec2(.09,.22),.07);
  float s=smin(sc,tail,.04);c=mix(c,accTone(vec3(1.,.72,.42),q,vec2(0.,-.2),uT),aSoft(s,pr)*ea);}
 else if(uNeck<2.5){ // бабочка
  vec2 b=q-vec2(0.,-.34);float w=min(length((b-vec2(-.12,0.))/vec2(.13,.09))-1.,length((b-vec2(.12,0.))/vec2(.13,.09))-1.)*.09;w=min(w,length(b)-.045);
  c=mix(c,accTone(vec3(.32,.3,.42),q,vec2(0.,-.3),uT),aSoft(w,pr)*ea);}
 else{ // колокольчик
  vec2 b=q-vec2(0.,-.42-.012*sin(uT*5.));float bell=max(length((b-vec2(0.,.02))/vec2(.1,.11))-1.,-b.y-.07)*.1;float rope=max(abs(q.y+.3+.03*q.x)-.025,d-.02);
  c=mix(c,accTone(vec3(1.,.55,.6),q,vec2(0.,-.3),uT),aSoft(rope,pr)*ea);c=mix(c,accTone(vec3(1.,.82,.42),q,vec2(0.,-.4),uT),aSoft(bell,pr)*ea);}
 return c;}
vec3 creature(vec3 c,vec2 p,float px){
 vec2 g=p-uP;float far=dot(g,g);
 float maxd=uR*3.2;for(int i=0;i<5;i++){if(uDrop[i].z>.002)maxd=max(maxd,length(uDrop[i].xy-uP)+uDrop[i].z*3.);}
 if(far>maxd*maxd)return c;
 float t=uT;vec2 q=toQ(p);
 float d=matterW(p,t);
 float mat=uMat;
 // 2D: плоское тело, мягкий размытый край, «неопознанная» дрожь контура и зерно
 float wob=mat<.5?.03:mat<1.5?0.:mat<2.5?.015:mat<3.5?.02:.025;
 float dd=d+wob*(fbm(q*1.4+vec2(t*.22,-t*.17))-.5)*2.;
 float soft=mat<.5?.09:mat<1.5?.012:mat<2.5?.05:mat<3.5?.1:.06;
 float bl=px/uR*1.2+soft+uBlur+(1.-uForm)*.16;
 vec2 L=normalize(vec2(-.55,.75));
 if(mat>2.5&&mat<3.5){c=mix(c,mix(uBB,uBA,.5),.38*uVis*exp(-max(dd,0.)*3.2));c=scr(c,uBA*.35*uVis*exp(-max(dd,0.)*6.));}  // сияние вокруг
 if(mat>3.5){ // мираж: цветные смещённые копии контура
  float dc=matterW(p+vec2(uR*.07,0.),t)+wob*(fbm(q*1.4+vec2(t*.22,-t*.17))-.5)*2.,dm=matterW(p-vec2(uR*.07,0.),t);
  c=mix(c,vec3(.35,.95,1.),.55*uVis*(1.-smoothstep(-bl,bl,dc)));c=mix(c,vec3(1.,.35,.85),.5*uVis*(1.-smoothstep(-bl,bl,dm)));}
 float al=(1.-smoothstep(-bl,bl,dd))*uVis;
 if(al>.002){
  float lf=clamp(.5+dot(q,L)*.45,0.,1.);
  vec3 bc=mix(uBB,uBA,smoothstep(.05,1.,lf)*.85);
  if(mat>2.5&&mat<3.5)bc=mix(bc,mix(uBA,vec3(1.),.5),.45*exp(-dot(q-vec2(-.1,.1),q-vec2(-.1,.1))/.35));
  float gr=mat<.5?.07:mat<1.5?.025:mat<2.5?.24:.06;
  float h=hash(floor(p*uRes.y*(mat>1.5&&mat<2.5?.5:1.))+fract(t*2.)*31.);
  bc+=(h-.5)*gr;
  if(uDirt>.01){float gy=dot(bc,vec3(.3,.59,.11));bc=mix(bc,mix(vec3(gy),vec3(.55,.45,.35),.35),uDirt*.45);
   for(int k=0;k<7;k++){float fk=float(k);vec2 sp=vec2(hash(vec2(fk,1.))-.5,hash(vec2(fk,2.))-.6)*1.3;float rr=.07+.07*hash(vec2(fk,3.));
    float sd=length((q-sp)*vec2(1.,1.25))-rr+.012*sin(atan(q.y-sp.y,q.x-sp.x)*3.+fk);bc=mix(bc,vec3(.45,.36,.28),fill(sd,.05)*smoothstep(fk/7.,fk/7.+.15,uDirt)*.55);}}
  if(uSpark>.01){bc=mix(bc,vec3(1.),uSpark*.35);c=mix(c,mix(uBA,vec3(1.),.5),uSpark*.3*exp(-max(d,0.)*8.));}
  c=mix(c,bc,al);}
 if(uFoam>.01){float fm=0.;for(int k=0;k<6;k++){vec4 f=uFP[k];if(f.z<.01)continue;for(int j=0;j<5;j++){float fj=float(j);vec2 o=vec2(cos(fj*2.4+f.w),sin(fj*2.4+f.w))*f.z*.6;
   float bd=length(q-f.xy-o)-f.z*(.55+.25*hash(vec2(fj,f.w)));fm=max(fm,fill(bd,.04));}}
  vec3 fc=mix(vec3(1.),vec3(.86,.92,1.),.3);c=mix(c,fc,fm*uFoam*.95*uVis);}
 // ---- глаза ----
 float ea=uEyeA*uForm*uVis;
 if(ea>.01){
  float pr=px/uR*1.2;vec2 lk=uLook*vec2(.12,.08);
  float hap=(uExpr>.5&&uExpr<1.5)?1.:0.,slp=(uExpr>1.5&&uExpr<2.5)?1.:0.,sur=(uExpr>2.5&&uExpr<3.5)?1.:0.;
  vec3 ink=vec3(.06,.05,.09);float bk=clamp(1.-.95*uBlink,.06,1.);
  if(uExpr>3.5&&uExpr<4.5){ // любовь: глаза-сердечки
   float hd=1e3;for(int i=0;i<2;i++){float sg=i==0?-1.:1.;float sc=.3*(1.+.06*sin(uT*9.));vec2 e=(q-vec2(sg*.28,-.16)-lk*.5)/sc;hd=min(hd,sdHeart(e)*sc);}
   float gr=(hash(q*500.+fract(uT*3.)*13.)-.5)*.08;
   c=scr(c,vec3(1.,.45,.62)*.45*exp(-max(hd,0.)*18.)*ea);
   vec3 hc=mix(vec3(1.,.36,.55),vec3(1.,.72,.82),smoothstep(-.06,.02,-hd-.03))+gr;
   c=mix(c,hc,(1.-smoothstep(-.03,.025,hd))*ea);}
  else if(uExpr>4.5&&uExpr<5.5){ // грусть: глаза вниз, приопущены, слезинка
   float ed=1e3;for(int i=0;i<2;i++){float sg=i==0?-1.:1.;vec2 e=q-vec2(sg*.28,-.07);float d0=(length(e/vec2(.12,.13))-1.)*.12;float lid=e.y-.02+sg*e.x*.35;ed=min(ed,max(d0,lid));}
   c=mix(c,ink,fill(ed,pr)*ea);vec2 tq=q-vec2(-.3,-.24-.06*fract(uT*.4));c=mix(c,vec3(.6,.85,1.),fill(length(tq*vec2(1.,.75))-.035,pr)*ea*(1.-fract(uT*.4)));}
  else if(uExpr>5.5){ // смех: >  <
   float w2=1e3;for(int i=0;i<2;i++){float sg=i==0?-1.:1.;vec2 e=q-vec2(sg*.27,-.03);e.x*=sg;float l1=sdCap(rot(.55)*(e-vec2(-.06,.04)),.065,.026),l2=sdCap(rot(-.55)*(e-vec2(-.06,-.04)),.065,.026);w2=min(w2,min(l1,l2));}
   c=mix(c,ink,fill(w2,pr)*ea);}
  else if(slp>.5||hap>.5){float w2=1e3;for(int i=0;i<2;i++){float sg=i==0?-1.:1.;vec2 e=q-vec2(sg*.27,-.02)-lk*.4;
    if(slp>.5){e.y+=e.x*e.x*2.;w2=min(w2,sdRB(e,vec2(.1,0.),.028));}
    else{vec2 hh=e+vec2(0.,.06);w2=min(w2,hh.y>0.?abs(length(hh)-.1)-.03:length(vec2(abs(hh.x)-.1,hh.y))-.03);}}
   c=mix(c,ink,fill(w2,pr)*ea);}
  else if(uEyeS<.5){ // блестяшки: большие глянцевые глаза с двумя бликами
   float ed=1e3,hl=1e3;
   for(int i=0;i<2;i++){float sg=i==0?-1.:1.;vec2 e=q-vec2(sg*.3,-.04)-lk;vec2 es=vec2(.15,.18)*(1.+.12*sur);
    vec2 ee=vec2(e.x,e.y/bk);float d0=(length(ee/es)-1.)*es.x;ed=min(ed,d0);
    float h0=min(length(ee-vec2(-.045,.065))-.058,length(ee-vec2(.06,-.07))-.026);hl=min(hl,max(h0,d0));}
   c=mix(c,ink,fill(ed,pr)*ea);vec3 shine=mix(ink,vec3(.35,.38,.6),.6);
   c=mix(c,shine,fill(ed+.05,.06)*ea*.0);
   c=mix(c,vec3(1.),fill(hl,pr)*ea*step(.3,bk));}
  else if(uEyeS<1.5){ // визор: белая плашка с двумя зрачками
   vec2 v=rot(.07)*(q-vec2(.02,.02)-lk*.35);vec2 vs=vec2(.44,.2*bk*(1.+.15*sur));
   float vd=sdRB(v,vs,min(vs.y,.2));
   float pr2=1e3,hl=1e3;for(int i=0;i<2;i++){float sg=i==0?-1.:1.;vec2 e=v-vec2(sg*.2,-.01)-lk*.9;e.y/=bk;pr2=min(pr2,length(e)-.155*(1.+.1*sur));hl=min(hl,length(e-vec2(-.05,.05))-.04);}
   pr2=max(pr2,vd);vec3 vc=vec3(1.);vc=mix(vc,ink,fill(pr2,pr));vc=mix(vc,vec3(1.),fill(max(hl,pr2),pr)*step(.3,bk));
   c=mix(c,vc,fill(vd,pr)*ea);}
  else if(uEyeS<2.5){ // глазища
   float wd=1e3,pd=1e3,hd=1e3;
   for(int i=0;i<2;i++){float sg=i==0?-1.:1.;vec2 e=q-vec2(sg*.22,0.)-lk*.35;e.y/=bk;float w0=length(e)-.2*(1.+.12*sur);wd=min(wd,w0);vec2 pp=e-lk*.9-vec2(.02,-.03);
    float p0=max(length(pp)-.12,w0);pd=min(pd,p0);hd=min(hd,max(length(pp-vec2(-.04,.045))-.038,p0));}
   c=mix(c,vec3(1.),fill(wd,pr)*ea);c=mix(c,ink,fill(pd,pr)*ea);c=mix(c,vec3(1.),fill(hd,pr)*ea*step(.3,bk));}
  else if(uEyeS<3.5){ // бусинки
   float eyes=1e3,hl=1e3;for(int i=0;i<2;i++){float sg=i==0?-1.:1.;vec2 e=q-vec2(sg*.26,-.03)-lk;e.y/=bk;float d0=length(e)-.09*(1.+.3*sur);eyes=min(eyes,d0);hl=min(hl,max(length(e-vec2(-.025,.03))-.022,d0));}
   c=mix(c,ink,fill(eyes,pr)*ea);c=mix(c,vec3(1.),fill(hl,pr)*ea*.9*step(.3,bk));}
  else{ // звёздочки
   float sd=1e3;for(int i=0;i<2;i++){float sg=i==0?-1.:1.;vec2 e=q-vec2(sg*.27,-.02)-lk;e.y/=bk;float an=atan(e.y,e.x)+uT*.4*sg;float rr=.14*(.62+.38*cos(an*5.)*.5+.19);sd=min(sd,length(e)-rr*(1.+.15*sin(uT*3.)));}
   c=scr(c,vec3(1.,.9,.5)*.6*exp(-max(sd,0.)*25.)*ea);c=mix(c,vec3(1.,.97,.8),fill(sd,pr)*ea);c=mix(c,vec3(1.,.8,.35),fill(sd+.03,pr)*ea*.6);}
  // румянец
  float bls=uBlush*ea;
  {vec2 b1=(q-vec2(-.46,-.2))/vec2(1.,.6),b2=(q-vec2(.46,-.2))/vec2(1.,.6);c=mix(c,vec3(1.,.5,.66),bls*.6*(exp(-dot(b1,b1)/.01)+exp(-dot(b2,b2)/.01)));}
  c=accNeck(c,q,pr,ea,d);
  c=accHead(c,q,pr,ea,t);
 }
 // сон: пузырьки
 if(uSleepZ>.01){for(int k=0;k<3;k++){float fk=float(k);float ph=fract(t*.18+fk/3.);vec2 bp=uP+vec2(uR*(.6+.25*sin(ph*6.+fk)),uR*(.9+ph*1.6));float r=uR*.06*(1.+ph);
  float bd=length(p-bp)-r;c=mix(c,mix(c,vec3(1.),.7),fill(abs(bd)-r*.1,px)*uSleepZ*(1.-ph)*.9);}}
 return c;}

/* ---------- яйцо из жидкого стекла ---------- */
float eggD(vec2 q,float t){vec2 s=vec2(q.x*(1.+.13*q.y),q.y*.8);float d=length(s)-1.;
 float a=atan(q.y,q.x);d+=(.004+.03*uEggLiq)*sin(a*3.+t*1.3)*sin(a*2.-t*.9)+uEggW*.006*sin(length(q)*12.-t*4.);return d;}
vec3 egg(vec3 c,vec2 p,float px){
 vec2 q=(p-uEgg.xy)/uEgg.z;float t=uT;float A=uEgg.w;float H=uEggH;
 float shell=A*(1.-smoothstep(.0,.3,H));
 // тень и каустика на полу/фоне
 c*=1.-.1*shell*exp(-pow(q.x/1.,2.)-pow((q.y+1.32)/.14,2.));
 c+=mix(uRimA,uRimB,.5)*.08*shell*exp(-pow(q.x/.5,2.)-pow((q.y+1.3)/.1,2.));
 float d=eggD(q,t);
 float pr=px/uEgg.z;
 if(d<.2&&shell>.001){
  float inside=fill(d,pr*1.2+.004);
  float fr=smoothstep(-.42,0.,d);fr*=fr;
  float an=atan(q.y,q.x);
  vec3 gc=c*mix(vec3(1.),vec3(.97,.96,1.),.6);
  vec3 disp=mix(uRimA,uRimB,.5+.5*sin(an*1.3+t*.35));
  gc=mix(gc,mix(gc,disp,.35),fr*.6);                                          // плоский цветной край стекла
  gc=mix(gc,vec3(1.),.75*fill(length((rot(.6)*(q-vec2(-.45,.42)))/vec2(.06,.16))-1.,.15));
  gc+=vec3(1.,.72,.5)*uEggPalm.z*.28*exp(-dot(q-uEggPalm.xy,q-uEggPalm.xy)/.15);
  gc+=vec3(1.,.6,.8)*uEggPalm2.z*.28*exp(-dot(q-uEggPalm2.xy,q-uEggPalm2.xy)/.15);
  gc+=mix(uRimA,uRimB,.5)*uEggW*.08*exp(-dot(q,q)*1.5);
  gc+=(hash(p*uRes.y+fract(t*5.)*31.)-.5)*.045;
  c=mix(c,gc,inside*shell);
  c=mix(c,vec3(1.),fill(abs(d)-.006,pr*1.3+.003)*shell*.55);
  c=mix(c,uRimB,(1.-smoothstep(0.,.12,d))*step(0.,d)*shell*.25);
 }
 // стекло растекается каплями при вылуплении
 if(H>.01&&H<1.){for(int k=0;k<7;k++){float fk=float(k);float an=fk*.8976+.4*sin(fk*3.1);float sp2=.8+.4*hash(vec2(fk,2.));
  float e=eout(H);vec2 dp=uEgg.xy+vec2(cos(an)*1.,sin(an)*1.2)*uEgg.z*(.9+e*1.1*sp2)+vec2(0.,-H*H*.2);float r=uEgg.z*(.1+.05*hash(vec2(fk,5.)))*(1.-H)*(1.-H*.3);
  float dd=length(p-dp)-r;vec3 dcol=mix(c,vec3(1.),.35)+mix(uRimA,uRimB,fk/7.)*.18*smoothstep(-r*.7,0.,dd);
  c=mix(c,dcol,fill(dd,px*1.2)*A*(1.-H));}}
 return c;}



/* ---------- liquid glass: настоящее стекло для меню и кнопок, прямо в шейдере ----------
   uGR: x,y — центр в пикселях холста, z,w — полуразмеры; uGP: радиус, тип, видимость.
   тип 1 — панель, 2 — активная капля (молочная), 3 — кнопка, 4 — главная кнопка (белая) */
vec2 toWorld(vec2 f){vec2 sp=f/uRes*2.-1.;sp.x*=uAsp;vec2 s=(sp-uZA)/uZoom+uZB;return vec2(uCam+s.x,s.y);}
vec3 glassLayer(vec3 c,vec2 fc){
 float px=uRes.y/844.;
 for(int i=0;i<8;i++){vec4 R=uGR[i],P=uGP[i];if(P.z<.01)continue;
  vec2 pc=fc-R.xy;float r=min(P.x,min(R.z,R.w));float d=sdRB(pc,R.zw,r);
  if(d>0.){float sh=exp(-pow(max(sdRB(pc+vec2(0.,7.*px),R.zw,r),0.)/(16.*px),2.));c=mix(c,c*vec3(.8,.82,.9),sh*.3*P.z);continue;}
  vec2 q=abs(pc)-R.zw+r;vec2 n=(q.x>0.||q.y>0.)?normalize(max(q,0.))*sign(pc):(q.x>q.y?vec2(sign(pc.x),0.):vec2(0.,sign(pc.y)));
  float ew=min(16.*px,min(R.z,R.w)*.7);float edge=1.-smoothstep(0.,ew,-d);
  vec2 off=-n*edge*edge*(16.*px)-pc*.06;
  vec3 g;g.r=skyCol(toWorld(fc+off*1.15)).r;g.g=skyCol(toWorld(fc+off)).g;g.b=skyCol(toWorld(fc+off*.85)).b;
  float lu=dot(g,vec3(.3,.59,.11));g=mix(vec3(lu),g,1.25);
  float ty=P.y;float tk=ty<1.5?.1:ty<2.5?.7:ty<3.5?.16:.94;
  g=mix(g,vec3(1.),tk);
  vec2 L=normalize(vec2(-.6,.8));float rim=1.-smoothstep(0.,2.4*px,-d);
  g+=rim*(.3+.5*max(dot(n,L),0.))*(ty>3.5?.25:1.);
  g+=(1.-smoothstep(0.,1.8*px,-d))*.2*max(dot(n,-L),0.);
  g+=.1*smoothstep(R.w*.1,R.w,pc.y)*(1.-edge);
  float a=(1.-smoothstep(-1.,1.,d))*P.z;
  c=mix(c,min(g,vec3(1.)),a);}
 return c;}

/* сердечки от поглаживания: мягкие, с дымкой и зерном */
vec3 heartsLayer(vec3 c,vec2 p){
 for(int i=0;i<8;i++){vec4 h=uHT[i];if(h.w<.01)continue;vec2 e=(p-h.xy)/h.z;e.x*=1.05;e.y+=.45;
  float d=sdHeart(e)*h.z;float soft=h.z*.18;float a=(1.-smoothstep(-soft,soft*.6,d))*h.w;
  c=scr(c,vec3(1.,.5,.68)*.35*h.w*exp(-max(d,0.)/(h.z*.25)));
  vec3 col=mix(vec3(1.,.42,.6),vec3(1.,.82,.88),smoothstep(.2,1.,e.y))+(hash(p*900.+fract(uT*5.)*31.)-.5)*.1;
  c=mix(c,col,a*.92);}
 return c;}
void main(){
 vec2 fc=gl_FragCoord.xy;vec2 sp=fc/uRes*2.-1.;sp.x*=uAsp;
 vec2 s=(sp-uZA)/uZoom+uZB;float px=2./uRes.y/uZoom;
 vec2 p=vec2(uCam+s.x,s.y);
 vec3 c=vec3(0.);
 if(uOb<.999)c=sky(p);
 if(uOb>.001){vec3 o=obBG(p);c=uOb>.999?o:mix(c,o,uOb);}
 c=orbs(c,p);
 if(uVis>.001)c=creature(c,p,px);
 if(uEgg.w>.001)c=egg(c,p,px);
 c=heartsLayer(c,p);
 c=mix(c,c*vec3(.82,.82,.92),uDim);
 if(uOb<.5)c=glassLayer(c,fc);
 float gn=hash(fc+fract(uT*13.)*97.)+hash(fc*1.7+fract(uT*7.)*61.)-1.;c+=gn*(.012+.016*uOb);
 gl_FragColor=vec4(c,1.);
}`;

/* =====================================================================
   SofLuv · движок: состояние, данные, физика жидкой материи, рендер
   ===================================================================== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,sm=t=>{t=cl(t,0,1);return t*t*(3-2*t)};
const eio=t=>{t=cl(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},eout=t=>1-Math.pow(1-cl(t,0,1),3);
const hex=h=>{h=h.replace('#','');return[parseInt(h.slice(0,2),16)/255,parseInt(h.slice(2,4),16)/255,parseInt(h.slice(4,6),16)/255]};
const mix3=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
/* типографика: короткие слова не висят в конце строки, «—» не уходит в начало следующей */
const NBR=/(^|[\s(«„])((?:[вксуояиа]|не|на|по|за|от|до|из|ко|со|во|об|но|же|ли|бы|для|без|при|про|над|под|ни|то|это|ты|он|мы|вы|её|их|его|уже|ещё)) /gi;
function typo(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentNode&&/^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(n.parentNode.nodeName)?2:1});
 let n;while((n=w.nextNode())){const v=n.nodeValue;if(v.length<3)continue;const r=v.replace(NBR,'$1$2\u00A0').replace(/ —/g,'\u00A0—').replace(/(\d) (\S)/g,'$1\u00A0$2');if(r!==v)n.nodeValue=r}}
const css=c=>`rgb(${c.map(v=>Math.round(cl(v,0,1)*255)).join(',')})`;

/* ---------- данные ---------- */
const EL={
 water:{n:'Вода',a:'#CFEAFF',b:'#2F86FF',ra:'#9FDBFF',rb:'#5C8DFF',shp:[0,1,0],dark:0,mat:0,core:'#9FD8FF',
  w:3.4,z:1,mw:2.2,mz:.6,bob:.012,feel:'течёт и долго колышется после движения'},
 fire:{n:'Огонь',a:'#FFE3C4',b:'#FF5A3C',ra:'#FFC08A',rb:'#FF5A7A',shp:[1,0,0],dark:0,mat:1,core:'#FF7A2E',
  w:4.6,z:1,mw:2.2,mz:.6,bob:.008,feel:'вспыхивает и искрит, когда рад'},
 air:{n:'Воздух',a:'#FFFFFF',b:'#A99BFF',ra:'#B8F4FF',rb:'#FF8FE0',shp:[0,0,1],dark:0,mat:2,core:'#C7B8FF',
  w:2.5,z:1,mw:2.2,mz:.6,bob:.02,feel:'лёгкий, парит и иногда рассеивается в туман'},
 earth:{n:'Земля',a:'#E0F8E9',b:'#22B07A',ra:'#9FF0C8',rb:'#2FA6A0',shp:[0,0,0],dark:0,mat:3,core:'#3FD08A',
  w:3.6,z:1,mw:2.2,mz:.6,bob:.006,feel:'плотный, как мягкая глина — сжимается и пружинит'}};
const ANIM={cat:{n:'Кот',app:1,feel:'трётся о палец и медленно моргает'},dog:{n:'Пёс',app:2,feel:'бежит встречать и виляет всем телом'},
 bird:{n:'Птица',app:3,feel:'наклоняет голову, когда слушает'},otter:{n:'Выдра',app:4,feel:'игриво кувыркается на месте'}};
const TEMP={calm:{n:'Тихий',feel:'держится рядом и не суетится'},lively:{n:'Живой',feel:'много исследует и любит внимание'}};
const EYESH=[{n:'Кошачьи'},{n:'Круглые'},{n:'Бусинки'}];
const EYEC={amber:{n:'Янтарь',c:'#FFAE3B'},ice:{n:'Лёд',c:'#8DE6FF'},lime:{n:'Лайм',c:'#DDF26A'},rose:{n:'Роза',c:'#FF8DB4'},pearl:{n:'Жемчуг',c:'#F6F2FF'}};
const EYEDEF={water:'amber',fire:'ice',air:'lime',earth:'amber'};
const SHDEF={cat:0,dog:1,bird:2,otter:1};
/* ---------- общий гардероб малыша и небо пары ---------- */
// p — цена в искорках ✦ (0 — бесплатно). Купленное кем-то из пары доступно обоим.
const MATS={fog:{n:'Дымка',t:0,p:0},clean:{n:'Чётко',t:1,p:0},grain:{n:'Зерно',t:2,p:0},glow:{n:'Сияние',t:3,p:12},mirage:{n:'Мираж',t:4,p:25}};
const MATDEF={water:'fog',fire:'fog',air:'fog',earth:'fog'};
const GCOL={auto:{n:'Своя',p:0},sky:{n:'Небо',a:'#CFEAFF',b:'#2F86FF',p:0},coral:{n:'Коралл',a:'#FFE3C4',b:'#FF5A3C',p:0},lilac:{n:'Лаванда',a:'#F3EEFF',b:'#8E7BFF',p:0},mint:{n:'Мята',a:'#E0F8E9',b:'#22B07A',p:0},
 lemon:{n:'Лимон',a:'#FFF8D6',b:'#FFBE2E',p:5},rose:{n:'Роза',a:'#FFE3EE',b:'#FF5C9A',p:5},milk:{n:'Молоко',a:'#FFFFFF',b:'#D6D0C6',p:8},ink:{n:'Чернила',a:'#6A74A0',b:'#141A33',p:8}};
const EYES={shine:{n:'Блестяшки',t:0,p:0},visor:{n:'Визор',t:1,p:0},big:{n:'Глазища',t:2,p:0},dots:{n:'Бусинки',t:3,p:0},star:{n:'Звёздочки',t:4,p:15}};
const HEAD={none:{n:'Ничего',t:0,p:0},bow:{n:'Бантик',t:2,p:5},bud:{n:'Бутон',t:3,p:5},beanie:{n:'Шапочка',t:4,p:8},star:{n:'Звёздочка',t:7,p:8},halo:{n:'Нимб',t:1,p:10},phones:{n:'Наушники',t:5,p:15},crown:{n:'Корона',t:6,p:25}};
const NECK={none:{n:'Ничего',t:0,p:0},scarf:{n:'Шарфик',t:1,p:8},bowtie:{n:'Бабочка',t:2,p:6},bell:{n:'Колокольчик',t:3,p:10}};
const SKYP={auto:{n:'Под малыша',a:'#9CCBFF',b:'#1F6BFF'},blue:{n:'Небо',a:'#9CCBFF',b:'#1F6BFF'},rose:{n:'Роза',a:'#FFD3E4',b:'#FF5E9C'},peach:{n:'Персик',a:'#FFDCC8',b:'#FF7A5E'},lav:{n:'Лаванда',a:'#E6DBFF',b:'#8466FF'},
 mint:{n:'Мята',a:'#D2F7E6',b:'#22B48C'},lemon:{n:'Лимон',a:'#FFF3C0',b:'#FFAA2E'},mono:{n:'Туман',a:'#F4F4F6',b:'#B4B8C4'},night:{n:'Полночь',a:'#46508A',b:'#0D1230'}};
const CANV={blobs:{n:'Пятна',t:1,p:0},waves:{n:'Волны',t:2,p:0},rings:{n:'Кольца',t:3,p:0},arch:{n:'Арка',t:4,p:6},dots:{n:'Горошек',t:5,p:6},none:{n:'Чисто',t:0,p:0}};
const WX={auto:{n:'Как на улице',t:-1,p:0},none:{n:'Ясно',t:0,p:0},clouds:{n:'Облака',t:5,p:0},snow:{n:'Снег',t:1,p:0},rain:{n:'Дождь',t:2,p:0},fog:{n:'Туман',t:6,p:0},sun:{n:'Солнце',t:8,p:0},petals:{n:'Лепестки',t:3,p:8},sparks:{n:'Искры',t:4,p:10}};
/* реальная погода по локации каждого: WXR[0] — у тебя, WXR[1] — у партнёра (ставит geo.js) */
const WXR=[{t:0,temp:null},{t:0,temp:null}];
const wxT=i=>{const k=S.sky[i].wx;return k==='auto'||!WX[k]?WXR[i].t:WX[k].t};
const skyFor=g=>({pal:'auto',wx:'auto'});
const LK0=k=>({mat:MATS,col:GCOL,esh:EYES,head:HEAD,neck:NECK,wx:WX,cv:CANV}[k]);

/* ---------- состояние ---------- */
const KEY='sofluv4';
/* время суток квартиры: общее на двоих. Не спит — по часам (день 7–18, иначе вечер с лампами); спит — ночь */
const SKY={d:1,force:null};
function skyGoal(){if(SKY.force!=null)return SKY.force;if(M.mode==='sleep'||M.mode==='yawn')return 0;const h=new Date().getHours();return h>=7&&h<18?1:.4}
const DEF={stage:'boot',sky:[{pal:'blue',wx:'none'},{pal:'rose',wx:'none'}],wd:{own:{},log:[]},me:{name:'',phone:'',g:''},pair:{code:'',linked:false,since:''},ans:{},pet:{name:'',born:0},
 look:{head:'none',neck:'none',esh:'shine',mat:'fog',col:'auto',blush:1},egg:{day:'',me:0,her:0},feed:{day:'',n:0},sleep:false};
try{if(/[?#&]reset/.test(location.href)){localStorage.removeItem(KEY);localStorage.removeItem('sofluv4-us')}}catch(e){}
let S;try{S=JSON.parse(localStorage.getItem(KEY))||null}catch(e){S=null}
if(!S||!S.me)S=JSON.parse(JSON.stringify(DEF));
delete S.rooms;
if(!S.sky)S.sky=S.me&&S.me.g==='f'?[skyFor('f'),skyFor('m')]:[skyFor('m'),skyFor('f')];
if(!S.wd)S.wd={own:{},log:[]};
if(!EYES[S.look.esh])S.look.esh='shine';if(!S.look.v5){S.look.v5=1;if(S.look.esh==='visor')S.look.esh='shine'}
if(!S.look.v7){S.look.v7=1;S.sky.forEach(x=>{x.pal='auto'})}
if(!MATS[S.look.mat])S.look.mat='fog';S.look.head='none';S.look.neck='none';  /* голова и шея убраны: смотрелись криво */
if(!NECK[S.look.neck])S.look.neck='none';S.sky.forEach(x=>{if(!WX[x.wx]||(!S.look.v8&&x.wx==='none'))x.wx='auto'});S.look.v8=1;if(!S.look.neck)S.look.neck='none';if(!HEAD[S.look.head])S.look.head='none';if(!GCOL[S.look.col])S.look.col='auto';
if(!S.egg)S.egg={day:'',me:0,her:0};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
if(!S.pair.code){S.pair.code='LUV·'+String(1000+Math.floor(Math.random()*9000));}
const her=()=>S.me.g==='f'?'он':'она',herR=()=>S.me.g==='f'?'Его':'Её',herD=()=>S.me.g==='f'?'ему':'ей';

/* ---------- GL ---------- */
const cv=$('#gl');const gl=cv.getContext('webgl',{antialias:false,alpha:false,premultipliedAlpha:false,preserveDrawingBuffer:!!window.__TEST});
function sh(t,src){const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(s));throw new Error('shader')}return s}
function mkProg(fs){const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(p));p._ul={};return p}
let pg=null,curP=null;
const useP=p=>{curP=p;gl.useProgram(p)};
function initGL(){pg=mkProg(FS);useP(pg);
 const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)}
initGL();
/* телефон может отобрать WebGL (свернули, мало памяти) — тогда стекло не должно оставаться прозрачным над пустотой */
let GLLOST=false,GLOK=performance.now();
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();GLLOST=true;document.body.classList.remove('lg');document.body.classList.add('nogl')});
cv.addEventListener('webglcontextrestored',()=>{try{initGL();GLLOST=false;GLon=null;document.body.classList.remove('nogl')}catch(e){location.reload()}});
document.addEventListener('visibilitychange',()=>{GLOK=performance.now()});
if(!window.__TEST)setInterval(()=>{if(document.hidden)return;const late=performance.now()-GLOK>1200;document.body.classList.toggle('slowgl',late);document.body.classList.toggle('nogl',GLLOST||gl.isContextLost());if(late||GLLOST){document.body.classList.remove('lg');GLon=null}},500);
const U=n=>{const c=curP._ul;return c[n]!==undefined?c[n]:(c[n]=gl.getUniformLocation(curP,n))};
const u1=(n,v)=>gl.uniform1f(U(n),v),u2=(n,a,b)=>gl.uniform2f(U(n),a,b),u3=(n,c)=>gl.uniform3f(U(n),c[0],c[1],c[2]),u4=(n,a,b,c,d)=>gl.uniform4f(U(n),a,b,c,d);
const u3v=(n,arr)=>gl.uniform3fv(U(n),new Float32Array(arr.flat())),u4v=(n,arr)=>gl.uniform4fv(U(n),new Float32Array(arr.flat()));
let W=0,H=0,ASP=1,SCALE=1,DPR=Math.min(window.devicePixelRatio||1,2);
try{const di=gl.getExtension('WEBGL_debug_renderer_info');const rn=di?String(gl.getParameter(di.UNMASKED_RENDERER_WEBGL)):'';if(/swiftshader|llvmpipe|software|basic render|microsoft basic/i.test(rn)&&!window.__TEST){SCALE=.5;DPR=1}}catch(e){}
const FY=-.5,D=2.2;
function resize(){W=innerWidth;H=innerHeight;ASP=W/H;let pxs=W*H*DPR*DPR*SCALE*SCALE;const cap=9e5;let k=pxs>cap?Math.sqrt(cap/pxs):1;
 cv.width=Math.round(W*DPR*SCALE*k);cv.height=Math.round(H*DPR*SCALE*k);gl.viewport(0,0,cv.width,cv.height);}
addEventListener('resize',resize);resize();

/* ---------- камера и координаты ---------- */
const CAM={x:0,v:0,tx:0,zoom:1,zt:1,za:[0,0],zat:[0,0],zb:[0,0],zbt:[0,0]};
function toScr(x,y){const sx=((x-CAM.x)-CAM.zb[0])*CAM.zoom+CAM.za[0],sy=(y-CAM.zb[1])*CAM.zoom+CAM.za[1];return[(sx/ASP+1)/2*W,(1-(sy+1)/2)*H]}
function toW(px,py){const sx=(px/W*2-1)*ASP,sy=1-py/H*2;return[(sx-CAM.za[0])/CAM.zoom+CAM.zb[0]+CAM.x,(sy-CAM.za[1])/CAM.zoom+CAM.zb[1]]}

/* ---------- небо (плавная смена палитр) ---------- */
/* фон всегда сочетается с малышом: «Под малыша» строит палитру из его цвета (соседний оттенок, другой тон),
   а у ручных палитр включается страховка контраста — малыш не сливается и не блекнет */
const rgb2hsl=([r,g,b])=>{const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0,l=(mx+mn)/2;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h/=6}return[h,s,l]};
const hsl2rgb=([h,s,l])=>{const f=n=>{const k=(n+h*12)%12,a=s*Math.min(l,1-l);return l-a*Math.max(-1,Math.min(k-3,9-k,1))};return[f(0),f(8),f(4)]};
const lum=c=>.3*c[0]+.59*c[1]+.11*c[2];
function skyTarget(i){const p=SKYP[S.sky[i].pal]||SKYP.auto;const t=lookTarget();const ca=t.a,cb=t.b;const cm=mix3(ca,cb,.45);const [h,s0]=rgb2hsl(cb);
 if(S.sky[i].pal==='auto'||!SKYP[S.sky[i].pal]){const L=lum(cm);const s=Math.max(.55,Math.min(.95,s0));const hh=(h+(i?0.07:-0.06)+1)%1;
  if(L>.62)return{a:hsl2rgb([hh,s*.85,.62]),b:hsl2rgb([hh,s,.36])};   // светлый малыш → насыщенный тёмный фон
  if(L<.3)return{a:hsl2rgb([hh,s*.5,.93]),b:hsl2rgb([hh,s*.6,.76])};  // тёмный малыш → светлый пастельный фон
  return{a:hsl2rgb([hh,s*.8,.84]),b:hsl2rgb([hh,s*.95,.42])}}
 let a=hex(p.a),b=hex(p.b);const d=lum(mix3(a,b,.5))-lum(cm);
 if(Math.abs(d)<.18){const k=lum(cm)>.5?.62:1.35;a=a.map(v=>Math.min(1,v*k));b=b.map(v=>Math.min(1,v*k))}
 return{a,b}}
const SKC=[0,1].map(i=>{const t=skyTarget(i);return{a:t.a,b:t.b}});
function stepSky(dt){const k=1-Math.exp(-dt*2.5);SKC.forEach((c,i)=>{const t=skyTarget(i);c.a=mix3(c.a,t.a,k);c.b=mix3(c.b,t.b,k)})}

/* ---------- внешность (плавно) ---------- */
/* ---------- малыш из вас двоих ----------
   Цвет — смесь ваших стихий по кругу оттенков (вода + огонь = фиолетовый, а не серый).
   Ядро — как вы видите друг друга. Повадки — от обоих зверей. Характер — от обоих темпераментов.
   Порядок «сначала он, потом она» одинаковый на обоих телефонах, поэтому малыш у вас один и тот же. */
function hmix(x,y,k){const a=rgb2hsl(hex(x)),b=rgb2hsl(hex(y));let dh=b[0]-a[0];if(dh>.5)dh-=1;if(dh<-.5)dh+=1;
 return hsl2rgb([(a[0]+dh*k+1)%1,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k])}
function lc(s){return(s||'').toLowerCase()}
var CRk='',CRv=null;
function CR(){const me=S.ans||{},pa=(S.pair&&S.pair.linked&&S.pair.ans&&S.pair.ans.el)?S.pair.ans:null;
 const key=JSON.stringify([me,pa,S.me.g]);if(key===CRk&&CRv)return CRv;CRk=key;
 let A=me,B=pa;if(pa&&S.me.g==='f'){A=pa;B=me}
 const ea=EL[A.el]||EL.water,eb=B?(EL[B.el]||ea):ea,two=!!B;
 const avg=(f)=>two?(ea[f]+eb[f])/2:ea[f];
 const c={two,A,B,els:two&&B.el!==A.el?[A.el,B.el]:[A.el||'water'],
  a:two?hmix(ea.a,eb.a,.5):hex(ea.a),b:two?hmix(ea.b,eb.b,.5):hex(ea.b),ra:hex(ea.ra),rb:hex(eb.rb),
  core:two?hmix(EL[A.elP||B.el||'water'].core,EL[B.elP||A.el||'water'].core,.5):hex(EL[A.elP||A.el||'water'].core),
  shp:ea.shp.map((v,i)=>two?(v+eb.shp[i])/2:v),anim:A.anim||'cat',anims:[A.anim||'cat'].concat(two&&B.anim&&B.anim!==A.anim?[B.anim]:[]),
  temp:two?(A.temp===B.temp?A.temp:'mix'):(A.temp||'calm'),face:two?Math.round(((A.face||0)+(B.face||0))/2):(A.face||0),
  match:two?(+(A.elP===B.el)+(B.elP===A.el)):0,
  per:{w:avg('w'),z:avg('z'),mw:avg('mw'),mz:avg('mz'),bob:avg('bob'),feel:ea.feel}};
 c.has=x=>c.anims.includes(x);
 c.calm=()=>c.temp==='calm'||(c.temp==='mix'&&new Date().getHours()%2===0);
 const en=c.els.map(k=>lc(EL[k].n)),an=c.anims.map(k=>lc(ANIM[k].n));
 c.words=[c.els.length>1?en.join(' и '):(two?'чистая '+en[0]:en[0]),an.join(' и '),{calm:'тихий',lively:'живой',mix:'то тихий, то живой'}[c.temp]];
 if(c.match===2)c.words.push('вы видите друг друга');
 CRv=c;return c}
function lookTarget(){const c=CR();
 const gc=S.look.col&&S.look.col!=='auto'&&GCOL[S.look.col]?GCOL[S.look.col]:null;
 const mk=MATS[S.look.mat]?S.look.mat:'fog';
 return{a:gc?hex(gc.a):c.a,b:gc?hex(gc.b):c.b,ra:c.ra,rb:c.rb,core:c.core,mat:MATS[mk].t,ec:hex('#111111'),dark:0}}
const LK={ec:hex('#FFA41F'),a:hex('#C9DBFF'),b:hex('#8C8CFF'),ra:hex('#5FF2FF'),rb:hex('#FF5CD6'),core:hex('#C7B8FF'),coreA:0,mat:2,appW:0,headW:0};
function stepLook(dt,force){const t=OBT||lookTarget();const k=force?1:1-Math.exp(-dt*2.2);
 ['a','b','ra','rb','core','ec'].forEach(n=>{if(t[n])LK[n]=mix3(LK[n],t[n],k)});if(!OBT)LK.mat=t.mat;}
let OBT=null;// цели внешности во время онбординга (материя ещё не оформилась)

/* ---------- материя: физика ---------- */
const M={x:0,y:.05,vx:0,vy:0,tx:0,ty:.05,rx:0,ry:.05,ax:0,ay:0,R:.2,Rt:.2,
 m2:[0,0],v2:[0,0],m3:[0,0],v3:[0,0],m0:0,v0:0,
 str:0,sv:0,dir:[0,1],rot:0,rotT:0,
 form:0,formT:0,blur:.1,blurT:.1,eyeA:0,eyeAT:0,vis:1,visT:1,
 look:[0,0],lv:[0,0],lookT:[0,0],blink:0,expr:0,exprT:0,blush:0,blushT:0,
 poke:[0,0,0],pokeV:0,spark:0,sparkT:0,glow:.4,sleepZ:0,
 drops:[0,1,2,3,4].map(i=>({x:0,y:0,vx:0,vy:0,r:0,rt:0,lock:0})),
 room:0,wF:0,follow:false,fx:0,fy:0,mode:'idle',act:null,moment:null,nextMoment:0,ob:true};
const homeY=()=>FY+.2+M.R;
const A0=()=>S.ans||{};
function eyeLid(){const c=CR();const f=[.03,.11,.2][c.face||0]||.06;return f+(c.calm()?.04:0)}
function per(){return CR().per}
function impulse2(ang,a){M.v2[0]+=Math.cos(2*ang)*a;M.v2[1]+=Math.sin(2*ang)*a}
function impulse3(ang,a){M.v3[0]+=Math.cos(3*ang)*a;M.v3[1]+=Math.sin(3*ang)*a}
function physStep(h){
 const P=per();const w=M.ob?3:P.w,z=M.ob?.9:P.z;
 // сглаженная цель — убирает любые рывки цели
 const kt=1-Math.exp(-h*(M.follow?14:7));M.tx+=(M.rx-M.tx)*kt;M.ty+=(M.ry-M.ty)*kt;
 const ax=w*w*(M.tx-M.x)-2*z*w*M.vx,ay=w*w*(M.ty-M.y)-2*z*w*M.vy;
 M.vx+=ax*h;M.vy+=ay*h;M.x+=M.vx*h;M.y+=M.vy*h;
 // моды поверхности — жидкость в невесомости: инерция сплющивает каплю вдоль ускорения
 const A=Math.hypot(ax,ay),ph=Math.atan2(ay,ax);
 const jx=(ax-M.ax)/h,jy=(ay-M.ay)/h;M.ax=ax;M.ay=ay;
 const mw=2*Math.PI*(M.ob?1.6:P.mw),mz=M.ob?.2:P.mz;
 const f2=-.004*cl(A,0,9);
 M.v2[0]+=(-mw*mw*M.m2[0]-2*mz*mw*M.v2[0]+f2*Math.cos(2*ph)*mw*mw)*h;M.v2[1]+=(-mw*mw*M.m2[1]-2*mz*mw*M.v2[1]+f2*Math.sin(2*ph)*mw*mw)*h;
 M.m2[0]+=M.v2[0]*h;M.m2[1]+=M.v2[1]*h;
 const mw3=mw*1.55,J=Math.hypot(jx,jy),pj=Math.atan2(jy,jx),f3=0;
 M.v3[0]+=(-mw3*mw3*M.m3[0]-2*mz*mw3*M.v3[0]+f3*Math.cos(3*pj)*mw3*mw3)*h;M.v3[1]+=(-mw3*mw3*M.m3[1]-2*mz*mw3*M.v3[1]+f3*Math.sin(3*pj)*mw3*mw3)*h;
 M.m3[0]+=M.v3[0]*h;M.m3[1]+=M.v3[1]*h;
 const m0w=2*Math.PI*1.4;M.v0+=(-m0w*m0w*M.m0-2*.25*m0w*M.v0)*h;M.m0+=M.v0*h;
 for(const m of[M.m2,M.m3]){const l=Math.hypot(m[0],m[1]);if(l>.22){m[0]*=.22/l;m[1]*=.22/l}}
 M.m0=cl(M.m0,-.18,.18);
 // вытягивание вдоль скорости (капля в полёте)
 const sp=Math.hypot(M.vx,M.vy);if(sp>.05){const k=1-Math.exp(-h*10);M.dir[0]+=(M.vx/sp-M.dir[0])*k;M.dir[1]+=(M.vy/sp-M.dir[1])*k;const l=Math.hypot(M.dir[0],M.dir[1])||1;M.dir[0]/=l;M.dir[1]/=l;}
 const st=cl(sp*.1,0,.1);const sw=2*Math.PI*2.2;M.sv+=(sw*sw*(st-M.str)-2*.55*sw*M.sv)*h;M.str+=M.sv*h;
 // наклон от боковой скорости
 M.rot+=(cl(-M.vx*.35,-.35,.35)+M.rotT-M.rot)*(1-Math.exp(-h*6));
 // капли-спутники: отрываются при быстром движении и сливаются обратно
 M.drops.forEach((d,i)=>{if(d.lock)return;const lag=M.R*(.75+i*.38);const tx=M.x-M.dir[0]*lag*cl(M.str*3,0,1),ty=M.y-M.dir[1]*lag*cl(M.str*3,0,1);
  const dw=5.5-i*.6;d.vx+=(dw*dw*(tx-d.x)-2*.7*dw*d.vx)*h;d.vy+=(dw*dw*(ty-d.y)-2*.7*dw*d.vy)*h;d.x+=d.vx*h;d.y+=d.vy*h;
  d.rt=0;d.r+=(d.rt-d.r)*(1-Math.exp(-h*(d.rt>d.r?9:3.5)));});
 // ямка от тычка
 M.pokeV+=(-60*M.poke[2]-9*M.pokeV)*h;M.poke[2]+=M.pokeV*h;
 // взгляд — пружина
 const lw=M.mode==='sleep'?3:9;for(let k=0;k<2;k++){M.lv[k]+=(lw*lw*(M.lookT[k]-M.look[k])-2*lw*M.lv[k])*h;M.look[k]+=M.lv[k]*h;}
}

/* ---------- облака теста / фон онбординга ---------- */
const ORB=[0,1,2,3,4].map(()=>({x:0,y:0,r:.2,a:0,at:0,c:[1,1,1],tx:0,ty:0,fly:0}));
const OBB={c:[hex('#C9DCFF'),hex('#FFD3E6'),hex('#E3D7FF')],p:[[-.3,.55,.55,.7],[.35,.1,.5,.6],[-.1,-.6,.6,.5]],ct:null};
const EGG={x:0,y:.05,r:.25,a:0,at:0,w:0,wh:0,h:0,liq:1,palm:[0,0,0],palm2:[0,0,0],hold:false,done:false};
const SC={ob:1,obT:1,dim:0,dimT:0};

/* ---------- шлём юниформы ---------- */
function upload(t){
 u2('uRes',cv.width,cv.height);u1('uT',t);u1('uAsp',ASP);u1('uCam',CAM.x);u1('uD',D);u1('uFY',FY);
 u1('uZoom',CAM.zoom);u2('uZA',CAM.za[0],CAM.za[1]);u2('uZB',CAM.zb[0],CAM.zb[1]);u1('uDim',SC.dim);u1('uOb',SC.ob);
 u1('uDay',SKY.d);u3v('uSk',[SKC[0].a,SKC[0].b,SKC[1].a,SKC[1].b]);u2('uCv',1,1);u2('uWx',wxT(0),wxT(1));
 u4v('uObP',OBB.p);u3v('uObC',OBB.c);
 u4v('uOrb',ORB.map(o=>[o.x,o.y,o.r,o.a]));u3v('uOrbC',ORB.map(o=>o.c));
 u2('uP',M.x,M.y);u1('uR',M.R);u2('uM2',M.m2[0],M.m2[1]);u2('uM3',M.m3[0],M.m3[1]);u1('uM0',M.m0+.012*Math.sin(t*(M.mode==='sleep'?1.1:1.9)));
 u3('uStr',[M.dir[0],M.dir[1],Math.max(0,M.str)]);u1('uRot',M.rot);u1('uForm',M.form);u1('uBlur',M.blur);
 u4v('uDrop',M.drops.map(d=>[d.x,d.y,d.r,0]));
 u1('uEyeA',M.eyeA);u2('uLook',M.look[0],M.look[1]);u1('uBlink',M.blink);u1('uExpr',M.expr);u3('uEyeC',LK.ec);u1('uLimbs',0);{const lt=lookTarget();LK.dark=lerp(LK.dark||0,lt.dark,.2);u1('uDarkB',SC.ob>.5&&M.form<.9?0:(LK.dark>.5?1:0));const e={shp:CR().shp};u3('uShp',(M.ob&&OB.stage!=='egg'&&OB.stage!=='name')?[0,0,0]:(S.look.head==='beanie'&&!M.ob?[0,e.shp[1],e.shp[2]]:e.shp));}u1('uEyeS',(EYES[S.look.esh]||EYES.visor).t);u1('uLid',eyeLid());u1('uBlush',S.look.blush?(M.ob?.45*M.form:.5+.5*M.blush):0);
 {const an=CR().anim;const happy=M.expr===1||(M.wag&&NOW-M.wag<1.5);
  const ta=an==='cat'?Math.sin(t*1.3)*.35+Math.sin(t*.47)*.15:an==='dog'?(happy?Math.sin(t*16)*.4:Math.sin(t*3)*.12):an==='bird'?Math.sin(t*2.2)*.15:Math.sin(t*1.1)*.25;
  u1('uTailA',ta);const wv=M.waveT!=null?NOW-M.waveT:9;u1('uWave',wv<1.3?Math.sin(wv*13)*Math.sin(Math.min(wv/1.3,1)*Math.PI):0);
  const pd=Math.min(Math.abs(M.vx)*2.5,1)*.07;const hop=M.hopK||0;u2('uPad',Math.max(0,Math.sin(t*12))*pd+hop*.08,Math.max(0,-Math.sin(t*12))*pd+hop*.08);}
 u1('uApp',ANIM[CR().anim]?ANIM[CR().anim].app:0);u1('uAppW',LK.appW*((S.look.head==='beanie'&&!M.ob)?0:1));u1('uHead',LK.headW>.5?HEAD[S.look.head].t:0);u1('uNeck',LK.headW>.5?(NECK[S.look.neck]||NECK.none).t:0);
 u3('uPoke',[M.poke[0],M.poke[1],M.poke[2]]);u1('uMat',LK.mat);u1('uSpark',M.spark);u1('uGlow',M.glow);u1('uVis',M.vis);u1('uCoreA',LK.coreA);u1('uSleepZ',M.sleepZ);
 u3('uBA',LK.a);u3('uBB',LK.b);u3('uCore',LK.core);u3('uRimA',LK.ra);u3('uRimB',LK.rb);
 // свет «солнца» пространства на малыше
 u2('uLDir',-.59,.8);
 glassUniforms();
 if(window.LIFE)LIFE.uniforms();else{u1('uDirt',0);u1('uFoam',0)}
 u4('uEgg',EGG.x,EGG.y,EGG.r,EGG.a);u1('uEggW',EGG.w);u1('uEggH',EGG.h);u1('uEggLiq',EGG.liq);u4('uEggPalm',EGG.palm[0],EGG.palm[1],EGG.palm[2],0);u4('uEggPalm2',EGG.palm2[0],EGG.palm2[1],EGG.palm2[2],0);
}

/* liquid glass: позиции стеклянных элементов → шейдер (настоящее преломление фона, работает и на iPhone) */
const GLS=[['#nav',1,31],['#lens',2,26],['#aFeed .ci',4,28],['#aWash .ci',3,28],['#aSleep .ci',3,28],['#aGo .ci',3,28],['#fire',3,19]];
var GLon=false;window.CR=CR;
function glassUniforms(){const on=OB.stage==='home'&&window.TAB!=='us'&&SC.ob<.5&&!document.body.classList.contains('nogl')&&!document.body.classList.contains('slowgl');if(on!==GLon){GLon=on;document.body.classList.toggle('lg',on)}
 const R=[],P=[];const sx=cv.width/innerWidth,sy=cv.height/innerHeight;
 for(let i=0;i<8;i++){const g=GLS[i];let el=g&&on?$(g[0]):null;if(!el){R.push([0,0,0,0]);P.push([0,0,0,0]);continue}
  const b=el.getBoundingClientRect();let op=1;for(let e=el;e&&e!==document.body;e=e.parentElement){const o=+getComputedStyle(e).opacity;op*=isNaN(o)?1:o;if(op<.01)break}
  R.push([(b.left+b.width/2)*sx,cv.height-(b.top+b.height/2)*sy,b.width/2*sx,b.height/2*sy]);P.push([g[2]*sy,g[1],b.width>0?op:0,0])}
 u4v('uGR',R);u4v('uGP',P)}
function renderAll(t){if(GLLOST||gl.isContextLost())return;useP(pg);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);upload(t);gl.drawArrays(gl.TRIANGLES,0,3);GLOK=performance.now()}

/* =====================================================================
   SofLuv · данные пары
   С v14 новые данные хранятся открытым видом: {v:0, d:…}. Их защищают правила доступа базы (RLS):
   пару видят только двое и модерация. Шифрования на телефоне больше нет — нет ключа, который можно потерять.
   Старые записи (v1/v2, до v14) ещё зашифрованы: их читаем ключом, если он сохранился на этом телефоне.
   ===================================================================== */
const SEC=(()=>{
const A32='ABCDEFGHJKMNPQRSTUVWXYZ23456789';           // без похожих символов: 0/O, 1/I/L
const te=new TextEncoder(),td=new TextDecoder();
const b64=u=>{let s='';const b=new Uint8Array(u);for(let i=0;i<b.length;i++)s+=String.fromCharCode(b[i]);return btoa(s)};
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const ok=()=>!!(window.crypto&&crypto.subtle);
function rnd(n){return crypto.getRandomValues(new Uint8Array(n))}
function code(n){const b=rnd(n);let s='';for(let i=0;i<n;i++)s+=A32[b[i]%A32.length];return s}   // смещение ~0.3% — для кода пары не критично
function newSecret(){return code(32)}                                   // 32 символа × ~4.95 бит ≈ 158 бит
const fmtSecret=s=>s.replace(/(.{4})/g,'$1 ').trim();
const normSecret=s=>(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
/* IndexedDB: маленькое хранилище ключа */
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open('sofluv-keys',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function put(k,v){const d=await idb();return new Promise((res,rej)=>{const t=d.transaction('k','readwrite');t.objectStore('k').put(v,k);t.oncomplete=res;t.onerror=()=>rej(t.error)})}
async function get(k){const d=await idb();return new Promise((res,rej)=>{const t=d.transaction('k','readonly');const r=t.objectStore('k').get(k);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function del(k){const d=await idb();return new Promise(res=>{const t=d.transaction('k','readwrite');t.objectStore('k').delete(k);t.oncomplete=res})}
let KEY=null,KEYP=null,RAW=null,CID='';
/* из секрета и id пары — ключи. id пары — соль: один секрет не даст ключи другой пары.
   deriveBits(256) с теми же параметрами даёт ровно тот же ключ, что раньше deriveKey, — старые записи читаются */
async function mk(secret,coupleId){const base=await crypto.subtle.importKey('raw',te.encode(normSecret(secret)),'HKDF',false,['deriveBits']);
 const bits=info=>crypto.subtle.deriveBits({name:'HKDF',hash:'SHA-256',salt:te.encode('sofluv:'+coupleId),info:te.encode(info)},base,256);
 const raw=new Uint8Array(await bits('sofluv-e2e-v1')),rawP=new Uint8Array(await bits('sofluv-private-v1'));
 KEY=await crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['encrypt','decrypt']);KEYP=await crypto.subtle.importKey('raw',rawP,{name:'AES-GCM'},false,['encrypt','decrypt']);RAW=raw;CID=coupleId}
async function setup(secret,coupleId){await mk(secret,coupleId);await put('cid',coupleId);await put('secret',normSecret(secret));try{await del('key')}catch(e){}return true}
async function load(){if(!ok())return false;try{CID=await get('cid')||'';KEY=null;const s=await get('secret');if(s&&CID)await mk(s,CID);return !!KEY}catch(e){return false}}
/* копия ключа сообщений для модерации: шифруем открытым ключом модератора */
async function escrow(pubJwk){if(!RAW)return'';const pk=await crypto.subtle.importKey('jwk',typeof pubJwk==='string'?JSON.parse(pubJwk):pubJwk,{name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt']);
 return b64(await crypto.subtle.encrypt({name:'RSA-OAEP'},pk,RAW))}
async function secret(){try{return await get('secret')||''}catch(e){return''}}
async function forget(){KEY=null;KEYP=null;RAW=null;CID='';try{await del('key');await del('cid');await del('secret')}catch(e){}}
/* шифр: AES-GCM, случайный IV 96 бит на каждое сообщение, id пары — доп. данные (AAD) */
async function enc(obj){return{v:0,d:obj}}
async function dec(box){if(!box)return null;if(box.v===0)return box.d===undefined?null:box.d;if(!box.ct)return null;
 const k=box.v===2?KEYP:KEY;if(!k)return null;try{const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(box.iv),additionalData:te.encode(CID)},k,unb64(box.ct));return JSON.parse(td.decode(pt))}catch(e){return null}}
const encP=enc,decP=dec;
/* старые файлы (.bin) — зашифрованы; новые (.raw) — как есть */
async function decBytes(buf){if(!KEY)throw new Error('Старое фото или голосовое: открыть можно только на телефоне, где был ключ пары');const u=new Uint8Array(buf);return crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12),additionalData:te.encode(CID)},KEY,u.slice(12))}
return{escrow,encP,decP,ok,code,newSecret,fmtSecret,normSecret,setup,load,secret,forget,enc,dec,decBytes,has:()=>!!KEY};})();
window.SEC=SEC;

/* =====================================================================
   SofLuv · облако (Supabase). Если config.js пустой — приложение работает в демо-режиме на одном телефоне.
   Здесь: вход по коду из почты, создание/вход в пару по ссылке с секретом, синхронизация малыша,
   realtime (второй телефон видит всё сразу), шифрованные карточки/записки/медиа/локация, web push.
   Сервер — единственный, кто меняет жизнь малыша, огонёк и искорки (функции care/buy в schema.sql).
   ===================================================================== */
const CLOUD=(()=>{
const CFG=window.SOFLUV_CONFIG||{};
const on=!!(CFG.url&&CFG.anonKey&&window.supabase&&window.supabase.createClient);
let sb=null,me=null,cp=null,ch=null,partner=null;     // cp — строка пары
if(on)sb=window.supabase.createClient(CFG.url,CFG.anonKey,{auth:{persistSession:true,autoRefreshToken:true,storageKey:'sofluv-auth',detectSessionInUrl:true}});
const ready=()=>on&&!!me&&!!cp;
const side=()=>cp&&me?(cp.a===me.id?0:1):0;                 // я — a (0) или b (1)
const pid=()=>cp?(side()===0?cp.b:cp.a):null;                 // id партнёра
const todayISO=()=>{const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
let todayWho={me:false,her:false};
/* ---------- вход ---------- */
async function session(){if(!on)return null;const {data}=await sb.auth.getSession();me=data.session?data.session.user:null;return me}
async function sendCode(email){email=(email||'').trim().toLowerCase();const {error}=await sb.auth.signInWithOtp({email,options:{shouldCreateUser:true,emailRedirectTo:location.origin+location.pathname}});if(error)throw error;return true}
async function verify(email,code){email=(email||'').trim().toLowerCase();code=(code||'').replace(/\D/g,'');
 // новому человеку Supabase шлёт письмо «подтверждение», вернувшемуся — «вход»; пробуем оба вида кода
 let r=await sb.auth.verifyOtp({email,token:code,type:'email'});if(r.error&&!/rate|many/i.test(r.error.message))r=await sb.auth.verifyOtp({email,token:code,type:'signup'});
 const {data,error}=r;if(error)throw error;me=data.user;
 await sb.from('profiles').upsert({id:me.id},{onConflict:'id',ignoreDuplicates:true});return me}
/* половинка ушла: её данные стираем с телефона */
function partnerLeft(row){S.pair.pid=null;S.pair.ans=null;S.pair.pname='';S.pair.pg='';partner=null;if(window.US)US.setCard('her',{});
 save();if(OB.stage==='home')toast('Половинка вышла из пары. Малыш остался с тобой')}
/* разорвать пару самому: малыш остаётся у половинки, ты начинаешь с нового яйца */
function resetLocal(){S.pair={code:'',linked:false,since:''};S.pet={name:'',born:0};S.egg={day:'',me:0,her:0};S.ans={};S.ldr={mood:{},q2:{},meet:'',peace:{}};S.cycHer=null;S.feedL=[];S.qDay='';
 S.look={head:'none',neck:'none',esh:'shine',mat:'fog',col:'auto',blush:1};S.wd={own:{},log:[]};if(S.mech)S.mech.cloud=null;if(window.US)US.reset();save()}
function hardReload(){try{location.replace(location.pathname+location.search)}catch(e){location.reload()}}
/* свои файлы в хранилище удаляем сами (SQL их не трогает) — чтобы не копились */
async function purgeMyMedia(){try{if(!cp)return;const {data}=await sb.storage.from('media').list(cp.id,{limit:1000});if(data&&data.length)await sb.storage.from('media').remove(data.map(f=>cp.id+'/'+f.name))}catch(e){}}
async function leaveCouple(){await purgeMyMedia();const {error}=await sb.rpc('leave_couple');if(error)throw error;await SEC.forget();cp=null;if(ch){sb.removeChannel(ch);ch=null}resetLocal();try{sessionStorage.setItem('sofluv-msg','Пара разорвана. Начнём заново')}catch(e){}hardReload()}
/* половинка разорвала пару — малыш исчез у обоих, начинаем с нуля */
let goneBusy=0;async function coupleGone(){if(goneBusy)return;goneBusy=1;if(ch){sb.removeChannel(ch);ch=null}cp=null;await SEC.forget();const nm=S.pair.pname;resetLocal();
 try{sessionStorage.setItem('sofluv-msg',(nm||'Половинка')+' разорвал'+(S.me.g==='f'?'':'а')+' пару. Начнём заново')}catch(e){}hardReload()}
async function signOut(){try{await sb.auth.signOut()}catch(e){}await SEC.forget();me=null;cp=null}
/* ---------- пара ---------- */
function inviteLink(code){return location.origin+location.pathname+'#j='+code}
function parseInvite(s){s=(s||'').trim();const m=s.match(/#?j=([A-Z0-9]{8})(?:\.([A-Z0-9]{32}))?/i)||s.toUpperCase().replace(/[\s·•-]/g,'').match(/^([A-Z0-9]{8})([A-Z0-9]{32})?$/);return m?{code:m[1].toUpperCase(),secret:m[2]?m[2].toUpperCase():''}:null}
async function createPair(){const code=SEC.code(8);
 const {error}=await sb.rpc('create_couple',{p_code:code});if(error)throw error;await loadCouple();return{code,link:inviteLink(code)}}
async function joinPair(inv){const {data:cid,error}=await sb.rpc('join_couple',{p_code:inv.code});if(error)throw error;if(!cid)throw new Error('Код не подошёл или пара уже полная');
 if(inv.secret)await SEC.setup(inv.secret,cid).catch(()=>{});await loadCouple();return cid}
async function loadCouple(){const {data,error}=await sb.from('couples').select('*').or(`a.eq.${me.id},b.eq.${me.id}`).order('created_at',{ascending:false}).limit(1);
 if(error)throw error;cp=data&&data[0]||null;if(!cp&&S.pair&&S.pair.pid){S.pair.pid=null;await SEC.forget();resetLocal()}if(cp){await SEC.load();
  apply(cp);await loadPartner();await loadToday();subscribe();checkBan();if(window.GEO)GEO.flush()}return cp}
/* ---------- применяем строку пары к локальному состоянию ---------- */
function apply(row){if(!row)return;cp=row;
 const lifeT=Date.parse(row.life_at);S.life=Object.assign({},row.life,{t:lifeT});if(window.LIFE){Object.assign(LIFE.L,S.life);LIFE.tick()}
 S.sleep=row.sleeping;if(OB.stage==='home'){if(row.sleeping&&M.mode==='idle')M.mode='sleep';if(!row.sleeping&&M.mode==='sleep')wake()}
 const myRoom=row.room===side()?0:1;if(OB.stage==='home'&&M.room!==myRoom&&!M.act&&M.mode==='idle'){goVisit()}else if(OB.stage!=='home')M.room=myRoom;
 S.mech=S.mech||{};S.mech.cloud={streak:row.streak,sp:(row.sparks||{})[me.id]??3,spHer:pid()?((row.sparks||{})[pid()]??3):null,xp:row.xp};
 const own={};Object.entries((row.wardrobe||{}).own||{}).forEach(([k,v])=>own[k]=v===me.id?'me':'her');
 S.wd={own,log:((row.wardrobe||{}).log||[]).map(l=>({c:l.c,k:l.k,n:(LK0(l.c)||{})[l.k]?LK0(l.c)[l.k].n:l.k,who:l.who===me.id?'me':'her',ts:Date.parse(l.ts)}))};
 if(row.pet){const pp=row.pet,mid=me.id,oid=pid(),g=(o,k)=>k?(o||{})[k]:undefined;const prevHer=S.pet&&S.pet.prop&&S.pet.prop.her;
  S.pet=Object.assign({},S.pet,{name:pp.name||'',born:pp.born||S.pet.born||0,final:!!pp.final,by:pp.by||null,prop:{me:g(pp.prop,mid),her:g(pp.prop,oid)},vote:{me:g(pp.vote,mid),her:g(pp.vote,oid)}});
  const nh=S.pet.prop.her;if(nh&&nh!==prevHer&&!S.pet.final&&OB.stage==='home'&&window.NAME){toast(`${S.pair.pname||'Половинка'} предлагает имя «${nh}»`,'#B89BFF');setTimeout(()=>{if(NAME.state()==='choose'&&!(window.TOUR&&TOUR.active()))NAME.openChoose()},1500)}
  if(window.NAME)setTimeout(()=>NAME.finalized(),0)}
 if(row.look&&row.look.mat&&!lookPend){Object.assign(S.look,row.look);S.look.head='none';S.look.neck='none'}
 if(row.since)S.pair.since=row.since;S.pair.linked=!!row.b;S.pair.code=row.code;
 if(row.b)S.pair.pid=row.a===me.id?row.b:row.a;else if(S.pair.pid)partnerLeft(row);
 save();if(typeof updHud==='function'&&OB.stage==='home')updHud();if(window.TAB==='us'&&window.US)US.render()}
async function loadPartner(){const id=pid();if(!id){partner=null;return}
 const {data}=await sb.from('profiles').select('*').eq('id',id).single();partner=data||null;
 if(partner){S.pair.pg=partner.gender;if(partner.answers&&partner.answers.el){const was=S.pair.ans&&S.pair.ans.el;S.pair.ans=partner.answers;if(!was&&OB.stage==='home'&&S.pet.name)toast(`${S.pet.name} взял частичку от ${S.pair.pname||'половинки'}`,css(LK.b))}
  const card=await SEC.dec(partner.card);if(card&&window.US)US.setCard('her',card);
  const nm=await SEC.dec(partner.name_box);if(nm&&nm.n)S.pair.pname=nm.n;
  if(window.GEO)GEO.partner(await SEC.dec(partner.geo),partner.geo_at);
  if(partner.sky)S.sky[1]=Object.assign({pal:'auto',wx:'auto'},partner.sky);
  if(partner.wx){const old=WXR[1].t;WXR[1].t=partner.wx.t;WXR[1].temp=partner.wx.temp;if(old!==undefined&&old!==partner.wx.t&&[1,2,7].includes(partner.wx.t)&&OB.stage==='home'){const nm=S.pair.pname||(S.me.g==='f'?'Он':'Она');toast(`${nm} сейчас ${{1:'под снегом',2:'под дождём',7:'в грозу'}[partner.wx.t]} ${Math.round(partner.wx.temp)}°`,'#8FB8FF')}}
  swName()}}
/* имя партнёра — в IndexedDB для service worker: пуш покажет «Алина сейчас под снегом», хотя сервер имени не знает */
function swName(){try{const r=indexedDB.open('sofluv-sw',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>{const t=r.result.transaction('k','readwrite');t.objectStore('k').put(S.pair.pname||'', 'pname')}}catch(e){}}
function badgeClear(){try{if(navigator.clearAppBadge)navigator.clearAppBadge().catch(()=>{});const r=indexedDB.open('sofluv-sw',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>{r.result.transaction('k','readwrite').objectStore('k').put(0,'badge')}}catch(e){}}
badgeClear();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')badgeClear()});
async function loadToday(){const since=new Date();since.setHours(0,0,0,0);
 const {data}=await sb.from('events').select('who,kind,at').eq('couple',cp.id).gte('at',since.toISOString());
 todayWho={me:(data||[]).some(e=>e.who===me.id&&e.kind!=='gift'),her:(data||[]).some(e=>e.who!==me.id&&e.kind!=='gift')}}
/* ---------- забота: всё через сервер ---------- */
const KIND={feed:'feed',wash:'wash',hug:'hug',pet:'pet',tickle:'tickle',sleep:'sleep',wake:'wake',note:'note',voice:'voice',photo:'photo',dream:'dream',miss:'miss',visit:'visit',answer:'answer'};
let petT=0;
async function care(k){if(!ready()||!KIND[k])return;if(k==='pet'){if(Date.now()-petT<20000)return;petT=Date.now()}
 const {data,error}=await sb.rpc('care',{p_kind:KIND[k]});if(error){if(!/full/.test(error.message))reportErr('care:'+k,error);return}
 todayWho.me=true;apply(data)}
async function buy(c,k,p){const {data,error}=await sb.rpc('buy',{p_cat:c,p_key:k,p_price:p});if(error){toast(/enough/.test(error.message)?'Не хватает ✦':'Не получилось');return false}apply(data);return true}
async function namePet(kind,n){if(!ready())return;const {data,error}=await sb.rpc('name_pet',{p_kind:kind,p_name:n});if(error){toast('Не получилось сохранить имя');return}apply(data)}
async function setSince(d){if(!ready())return;const {data}=await sb.rpc('set_since',{p_date:d||null});if(data)apply(data)}
/* приглашение по ссылке ждёт входа: сохраняем и убираем из адреса (секрет не должен висеть в истории) */
const INV='sofluv-inv';
try{const m=location.hash.match(/#j=[A-Z0-9]{8}(?:\.[A-Z0-9]{32})?/i);if(m){localStorage.setItem(INV,m[0]);history.replaceState(null,'',location.pathname+location.search)}}catch(e){}
const pendingInvite=()=>{try{return parseInvite(localStorage.getItem(INV)||'')}catch(e){return null}};
const clearInvite=()=>{try{localStorage.removeItem(INV)}catch(e){}};
async function ensureCouple(){if(!me)return null;await loadCouple();const inv=pendingInvite();
 if(inv&&(!cp||!cp.b)&&(!cp||cp.code!==inv.code)){clearInvite();try{await joinPair(inv);S.egg={day:'',me:0,her:0};save();if(OB.stage!=='boot'&&OB.stage!=='hello'&&OB.stage!=='code')toast('Пара соединена')}catch(e){toast(/already/.test(e.message)?'Ты уже в паре':/attempts/.test(e.message)?'Слишком много попыток — подожди час':'Приглашение не подошло')}}
 else if(inv){clearInvite();if(cp&&cp.code===inv.code&&inv.secret){try{await SEC.setup(inv.secret,cp.id);await SEC.load()}catch(e){}}}  // своя ссылка на новом телефоне — возвращает ключ
 if(!cp)await createPair();return cp}
/* ---------- мечты: общие, текст и фото зашифрованы ---------- */
async function listDreams(){if(!ready())return null;const {data,error}=await sb.from('dreams').select('*').eq('couple',cp.id).order('created_at',{ascending:false});if(error)return null;
 const out=[];for(const r of data||[]){const b=await SEC.dec(r.box);if(b)out.push({id:r.id,t:b.t||'',photo:b.photo||null,done:r.done,date:r.done_at?Date.parse(r.done_at):0})}return out}
async function addDream(t){if(!ready())return null;const {data}=await sb.from('dreams').insert({couple:cp.id,box:await SEC.enc({t})}).select('id').single();return data&&data.id}
async function updDream(d){if(!ready())return;await sb.from('dreams').update({done:!!d.done,done_at:d.done?new Date(d.date||Date.now()).toISOString():null,box:await SEC.enc({t:d.t,photo:d.photo||null})}).eq('id',d.id)}
async function delDream(id){if(!ready())return;await sb.from('dreams').delete().eq('id',id)}
/* новый телефон: войти по почте можно, а ключа нет — вводим секрет пары (или открываем свежую ссылку от половинки) */
async function enterSecret(s){if(!cp)return false;const inv=parseInvite(s);const sec=inv?inv.secret:(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(sec.length!==32)return false;
 if(inv&&inv.code!==cp.code)return false;await SEC.setup(sec,cp.id);await SEC.load();await loadPartner();return true}
async function setPet(pet,look){if(!ready())return;const {data}=await sb.rpc('set_pet',{p_pet:pet||null,p_look:look||null});if(data)apply(data)}
/* гардероб и небо — общие: меняешь у себя, у половинки меняется через секунду */
let lookT=0,lookPend=false;function lookChanged(){if(!ready())return;clearTimeout(lookT);lookPend=true;
 lookT=setTimeout(async()=>{try{await Promise.all([setPet(null,S.look),saveProfile({sky:S.sky[0]})])}catch(e){reportErr('look',e)}lookPend=false},500)}
async function warmEgg(v){if(!ready())return null;const {data}=await sb.rpc('warm_egg',{p_amount:v});if(data)apply(data);return data&&data.egg}
async function streakCheck(){if(!ready())return;const {data}=await sb.rpc('streak_check');if(data)apply(data)}
async function streakRestore(){const {data,error}=await sb.rpc('streak_restore');if(error){toast(/30/.test(error.message)?'Возвращать можно раз в 30 дней':'Поздно — прошло больше суток');return false}apply(data);return true}
/* ---------- профиль: всё личное шифруется ---------- */
async function saveProfile(extra){if(!ready())return;const row=Object.assign({id:me.id},extra||{});const {error}=await sb.from('profiles').upsert(row);if(error){reportErr('profile',error);throw error}}
async function saveCard(card){if(!ready())return;await saveProfile({card:await SEC.enc(card)})}
async function saveName(n){if(!ready())return;await saveProfile({name_box:await SEC.enc({n})})}
async function saveBasics(){if(!ready())return;let tz='Asia/Almaty';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||tz}catch(e){}await saveProfile({gender:S.me.g,tz,answers:{el:S.ans.el,elP:S.ans.elP,anim:S.ans.anim,temp:S.ans.temp,face:S.ans.face},sky:S.sky[0]})}
let wxLast='';async function saveWx(w){if(!ready())return;const k=w.t+'|'+Math.round(w.temp);if(k===wxLast)return;wxLast=k;await saveProfile({wx:{t:w.t,temp:Math.round(w.temp*10)/10,code:w.code,at:new Date().toISOString()}})}
async function setMeet(d){if(!ready())return;const {data}=await sb.rpc('set_meet',{p_date:d||null});if(data)apply(data)}
/* ---------- записки, голосовые, фото ---------- */
async function sendNote(kind,payload,bytes){if(!ready())return null;if(S.banned)throw new Error('Аккаунт заблокирован модерацией');let media=null;
 if(bytes){media=`${cp.id}/${crypto.randomUUID()}.raw`;const type=(payload&&payload.mime)||'application/octet-stream';
  const {error}=await sb.storage.from('media').upload(media,new Blob([bytes],{type}),{contentType:type,upsert:false});if(error)throw error}
 const {data,error}=await sb.from('notes').insert({couple:cp.id,who:me.id,kind,box:await SEC.enc(payload),media}).select().single();if(error)throw error;
 care(kind==='text'?'note':kind);return data}
async function openNote(n){const body=await SEC.dec(n.box);let blob=null;
 if(n.media){const {data,error}=await sb.storage.from('media').download(n.media);if(error)throw new Error('Файл не найден — возможно, его удалили');
  const type=(body&&body.mime)||'application/octet-stream';
  if(n.media.endsWith('.raw'))blob=new Blob([await data.arrayBuffer()],{type});else blob=new Blob([await SEC.decBytes(await data.arrayBuffer())],{type})}
 if(n.who!==me.id&&!n.seen_at)sb.from('notes').update({seen_at:new Date().toISOString()}).eq('id',n.id).then(()=>{});
 return{body,blob}}
async function listNotes(limit,before,noAns){if(!ready())return[];let q=sb.from('notes').select('*').eq('couple',cp.id).order('at',{ascending:false}).limit(limit||30);
 if(before)q=q.lt('at',before);if(noAns)q=q.neq('kind','answer');const {data,error}=await q;if(error)throw error;return data||[]}
/* прочитано — одним запросом, как в мессенджерах: открыл чат — всё её стало прочитанным */
async function markSeen(ids){if(!ready()||!ids||!ids.length)return;const {error}=await sb.from('notes').update({seen_at:new Date().toISOString()}).in('id',ids).is('seen_at',null);if(error)reportErr('seen',error)}
/* удалить своё сообщение у обоих (и файл) */
async function delNote(row){if(!ready())throw new Error('нет сети');if(row.who!==me.id)throw new Error('Можно удалить только своё');
 if(row.media)await sb.storage.from('media').remove([row.media]).catch(()=>{});const {error}=await sb.from('notes').delete().eq('id',row.id);if(error)throw error}
/* «печатает…» — через тот же канал, без базы */
let typT=0,typUntil=0;function typing(){if(!ch||S.seenOff||Date.now()-typT<2500)return;typT=Date.now();ch.send({type:'broadcast',event:'typing',payload:{u:me.id}}).catch(()=>{})}
async function saveGeo(box){if(!ready())return;await saveProfile({geo:await SEC.enc(box),geo_at:new Date().toISOString()})}
/* ---------- realtime ---------- */
/* ---------- «в сети» и «был N минут назад» ----------
   В сети — realtime presence (мгновенно, без записей в базу). Последний заход — profiles.seen_at раз в 2 минуты.
   Скрыл себя в настройках — не видишь и её (как в Telegram). */
let online=false,seenCol=true,seenT=0;
function presenceSync(){if(!ch)return;const st=ch.presenceState();const was=online;online=Object.values(st).some(a=>a.some(p=>p.u&&p.u===pid()));
 if(was!==online&&window.US)US.presence();if(was&&!online)setTimeout(loadSeen,4000)}
async function loadSeen(){if(!ready()||!pid())return;const {data}=await sb.from('profiles').select('seen_at').eq('id',pid()).maybeSingle();if(data&&partner){partner.seen_at=data.seen_at;if(window.US)US.presence()}}
async function touchSeen(force){if(!ready()||S.seenOff||!seenCol)return;if(!force&&Date.now()-seenT<9e4)return;seenT=Date.now();
 const {error}=await sb.from('profiles').update({seen_at:new Date().toISOString()}).eq('id',me.id);if(error&&/seen_at/.test(error.message||''))seenCol=false}
function track(){if(!ch||!me)return;if(!S.seenOff&&document.visibilityState==='visible')ch.track({u:me.id}).catch(()=>{});else ch.untrack().catch(()=>{})}
document.addEventListener('visibilitychange',()=>{track();touchSeen(true)});
setInterval(()=>{if(document.visibilityState==='visible')touchSeen()},12e4);
function presence(){return{typing:!S.seenOff&&Date.now()<typUntil,online:!S.seenOff&&online,seen:!S.seenOff&&partner&&partner.seen_at?Date.parse(partner.seen_at):0}}
function setSeenOff(v){S.seenOff=v?1:0;save();track();if(!v)touchSeen(true);if(window.US)US.presence()}
function subscribe(){if(ch)sb.removeChannel(ch);online=false;
 ch=sb.channel('c-'+cp.id,{config:{presence:{key:me.id}}})
  .on('presence',{event:'sync'},presenceSync)
  .on('broadcast',{event:'typing'},p=>{if(!p.payload||p.payload.u===me.id)return;typUntil=Date.now()+4500;if(window.US)US.presence();setTimeout(()=>{if(window.US)US.presence()},4600)})
  .on('postgres_changes',{event:'UPDATE',schema:'public',table:'notes',filter:`couple=eq.${cp.id}`},p=>{if(window.US&&p.new)US.noteUpd(p.new)})
  .on('postgres_changes',{event:'DELETE',schema:'public',table:'notes'},p=>{if(window.US&&p.old&&p.old.id)US.noteDel(p.old.id)})
  .on('postgres_changes',{event:'UPDATE',schema:'public',table:'couples',filter:`id=eq.${cp.id}`},p=>apply(p.new))
  .on('postgres_changes',{event:'*',schema:'public',table:'dreams',filter:`couple=eq.${cp.id}`},()=>{if(window.US)US.syncDreams(true)})
  .on('postgres_changes',{event:'DELETE',schema:'public',table:'couples'},p=>{if(cp&&p.old&&p.old.id===cp.id)coupleGone()})
  .on('postgres_changes',{event:'INSERT',schema:'public',table:'events',filter:`couple=eq.${cp.id}`},p=>{const e=p.new;if(e.who===me.id)return;todayWho.her=true;if(window.LIFE)LIFE.partnerDid(e.kind)})
  .on('postgres_changes',{event:'INSERT',schema:'public',table:'notes',filter:`couple=eq.${cp.id}`},async p=>{if(p.new.who===me.id||!window.LIFE)return;typUntil=0;if(p.new.kind==='answer'){const b=await SEC.dec(p.new.box);if(window.LDR&&LDR.incoming(b)){LIFE.incomingLdr(b);if(window.TAB==='us')US.render();return}}LIFE.incoming(p.new)})
  .on('postgres_changes',{event:'UPDATE',schema:'public',table:'profiles',filter:`id=eq.${pid()}`},p=>{
   // изменился только «последний заход» — не перезагружаем всю половинку
   const n=p.new||{};if(partner&&n.seen_at!==undefined){const strip=o=>JSON.stringify(Object.assign({},o,{seen_at:0}));if(strip(n)===strip(partner)){partner.seen_at=n.seen_at;if(window.US)US.presence();return}}
   loadPartner()})
  .subscribe(st=>{if(st==='SUBSCRIBED'){subFail=0;track();touchSeen(true)}
   // связь порвалась (метро, сон телефона) — переподключаемся сами, с паузой
   else if((st==='CHANNEL_ERROR'||st==='TIMED_OUT')&&cp){subFail++;clearTimeout(subT);subT=setTimeout(()=>{if(cp)subscribe()},Math.min(30e3,2e3*subFail))}})}
let subFail=0,subT=0;
/* ---------- web push ---------- */
const u8=b=>{const p='='.repeat((4-b.length%4)%4);const s=atob((b+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(s,c=>c.charCodeAt(0))};
async function enablePush(){if(!ready()||!CFG.vapidPublicKey)throw new Error('Пуши не настроены (нет VAPID-ключа в config.js)');
 if(!('serviceWorker' in navigator)||!('PushManager' in window))throw new Error(/iPhone|iPad/.test(navigator.userAgent)?'На iPhone пуши работают только из приложения на экране «Домой»: Поделиться → На экран «Домой»':'Браузер не поддерживает пуши');
 const perm=await Notification.requestPermission();if(perm!=='granted')throw new Error('Уведомления запрещены в настройках');
 const reg=await Promise.race([navigator.serviceWorker.ready,new Promise((_,j)=>setTimeout(()=>j(new Error('Приложение ещё загружается — открой его заново и попробуй')),9000))]);let sub=await reg.pushManager.getSubscription();if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(CFG.vapidPublicKey)});
 const j=sub.toJSON();const {error}=await sb.from('push_subs').upsert({user_id:me.id,endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth},{onConflict:'endpoint'});if(error){reportErr('push-save',error);throw new Error('Сервер не сохранил подписку')}return true}
/* уведомления уже разрешены — тихо проверяем подписку при каждом запуске (без вопросов человеку).
   Чинит тех, кто разрешил раньше, чем на сервере появился ключ пушей, и протухшие подписки */
/* проверочный пуш себе через сервер. null — функция на сервере старая (без проверки) */
async function pushTest(){const {data}=await sb.auth.getSession();const tk=data&&data.session&&data.session.access_token;if(!tk)return null;
 const r=await fetch(`${CFG.url}/functions/v1/notify?test=1`,{method:'POST',headers:{authorization:'Bearer '+tk,apikey:CFG.anonKey,'content-type':'application/json'},body:'{}'});
 if(r.status===401||r.status===404||r.status>=500)return null;return r.json()}
async function syncPush(){try{if(!ready()||!CFG.vapidPublicKey||!('Notification' in window)||Notification.permission!=='granted'||!('serviceWorker' in navigator)||!('PushManager' in window))return;
 const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();
 if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(CFG.vapidPublicKey)});
 const j=sub.toJSON();const {error}=await sb.from('push_subs').upsert({user_id:me.id,endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth},{onConflict:'endpoint'});if(error)reportErr('push-sync',error)}catch(e){reportErr('push-sync',e)}}
/* фото профиля: 512 px в хранилище пары, в карточке — только путь и маленькое превью */
async function uploadAva(blob,old){if(!ready())return null;const path=`${cp.id}/ava-${me.id}-${Date.now()}.jpg`;
 const {error}=await sb.storage.from('media').upload(path,blob,{contentType:'image/jpeg',upsert:false});if(error)throw error;
 if(old&&old.includes('/ava-'+me.id))sb.storage.from('media').remove([old]).then(()=>{},()=>{});return path}
async function fileBlob(path){const {data,error}=await sb.storage.from('media').download(path);if(error)throw error;return data}
async function savePushPrefs(){if(ready())await saveProfile({push_prefs:S.push})}
/* ---------- журнал ошибок: пишем на сервер коротко, без личного — чтобы чинить по логам, а не по скринам ---------- */
let errN=0,errLast='';function reportErr(where,e){const msg=String(e&&(e.message||e.msg)||e).slice(0,300);console.warn(where,msg);if(!on||!me||errN>20||msg===errLast)return;errN++;errLast=msg;
 sb.from('client_errors').insert({user_id:me.id,where_:String(where).slice(0,40),msg,ua:navigator.userAgent.slice(0,160),v:'v12'}).then(()=>{},()=>{})}
window.addEventListener('error',e=>reportErr('js',e.error||e.message));window.addEventListener('unhandledrejection',e=>reportErr('promise',e.reason));
async function maybeEscrow(){}  // с v14 данные открыты для модерации правилами доступа — копия ключа не нужна
async function checkBan(){try{const {data}=await sb.from('bans').select('user_id').eq('user_id',me.id).maybeSingle();S.banned=!!data}catch(e){}return S.banned}
/* ---------- удалить аккаунт и всё о себе ---------- */
async function deleteMe(){await purgeMyMedia();const {error}=await sb.rpc('delete_me');if(error)throw error;await SEC.forget();try{await sb.auth.signOut()}catch(e){}}
/* ---------- старт ---------- */
/* вернулся в приложение: пока телефон спал, realtime мог пропустить события — догружаем */
document.addEventListener('visibilitychange',()=>{if(document.hidden||!cp||!me)return;loadPartner().catch(()=>{});if(window.US){US.unread();if(US.chatOpen())US.chatReload()}
 if(ch&&ch.state!=='joined'){clearTimeout(subT);subscribe()}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&cp&&me)sb.from('couples').select('id').eq('id',cp.id).then(({data})=>{if(data&&!data.length)coupleGone()})});
async function boot(){if(!on)return false;await session();if(!me)return false;await SEC.load();try{await ensureCouple();if(S.me&&S.me.name)saveName(S.me.name).catch(()=>{});await streakCheck();await syncLdr();saveBasics();if(window.CYC)CYC.share();syncPush()}catch(e){console.warn(e)}return true}
/* записки-ответы за последние 2 суток → настроение, вопрос дня, мир */
async function syncLdr(){if(!ready()||!window.LDR)return;const {data}=await sb.from('notes').select('*').eq('couple',cp.id).eq('kind','answer').neq('who',me.id).gte('at',new Date(Date.now()-40*864e5).toISOString()).order('at').limit(300);for(const n of data||[])LDR.incoming(await SEC.dec(n.box))}
return{markSeen,delNote,typing,presence,setSeenOff,pushTest,syncPush,uploadAva,fileBlob,maybeEscrow,checkBan,reportErr,deleteMe,saveProfile,on,boot,ready,session,sendCode,verify,signOut,createPair,joinPair,ensureCouple,leaveCouple,listDreams,addDream,updDream,delDream,enterSecret,needKey:()=>false,namePet,setSince,pendingInvite,parseInvite,inviteLink,loadCouple,care,buy,setPet,lookChanged,warmEgg,streakRestore,
 saveCard,saveName,saveBasics,saveWx,setMeet,syncLdr,sendNote,openNote,listNotes,saveGeo,enablePush,savePushPrefs,today:()=>todayWho,side,me:()=>me,couple:()=>cp,partner:()=>partner};})();
window.CLOUD=CLOUD;

/* =====================================================================
   SofLuv · поведение и кадр
   ===================================================================== */
let T0=performance.now(),NOW=0,LAST=0,ACC=0;
let man=false;window.__man=()=>{man=true};
const rnd=(a,b)=>a+Math.random()*(b-a);
const CB=[];const after=(s,f)=>CB.push({t:NOW+s,f});

/* ---------- моргание ---------- */
let blinkT=2,blinkPh=-1,dbl=false;
function stepBlink(dt){blinkT-=dt;if(blinkT<=0&&blinkPh<0){blinkPh=0;dbl=Math.random()<.22;blinkT=rnd(2.4,5.5)*(CR().has('cat')?1.5:1)}
 if(blinkPh>=0){blinkPh+=dt/(CR().has('cat')&&!M.ob?.34:.17);M.blink=Math.sin(Math.min(blinkPh,1)*Math.PI);if(blinkPh>=1){blinkPh=dbl?-.0001:-1;if(dbl){dbl=false;blinkT=.12}M.blink=0;}}}

/* ---------- характер ---------- */
const isCalm=()=>CR().calm();
function wander(t){const c=isCalm()?1:1.7;const a=CR().has('otter')?'otter':'';
 let x=Math.sin(t*.21)*.07*c+Math.sin(t*.53+1.3)*.025*c,y=Math.sin(t*.37+.5)*.018*c+Math.sin(t*.9)*per().bob;
 if(a==='otter'){x=Math.sin(t*.3)*.08*c;y=Math.sin(t*.6)*.03*c}
 return[x,y]}
let glanceT=1;
function stepGlance(dt){glanceT-=dt;if(glanceT>0)return;glanceT=rnd(1.8,4.2);
 const r=Math.random();if(r<.35)M.lookT=[0,0];else if(r<.55){M.lookT=[-.7,.6]}else M.lookT=[rnd(-1,1),rnd(-.6,.6)];
 if(CR().has('bird'))M.rotT=rnd(-.18,.18);}

/* ---------- «моменты» материи — с замахом, действием и затуханием ---------- */
function startMoment(){if(M.mode!=='idle'||M.act)return;const els=CR().els;const el=els[Math.floor(Math.random()*els.length)]||'water';M.moment={el,t0:NOW};}
function stepMoment(){const mo=M.moment;if(!mo)return[0,0];const t=NOW-mo.t0;let ox=0,oy=0;
 if(mo.el==='water'){ // волна: вдох → волна по кругу → покачивание
  if(t<.5){M.m0=lerp(M.m0,-.05,.08);M.lookT=[0,.5]}
  else if(t<2.2){M.lookT=[Math.sin((t-.5)*3.),.3];M.exprT=t>1.4?1:0}
  else if(t>2.9){M.exprT=0;M.moment=null}}
 else if(mo.el==='fire'){ // вспышка: присел → выстрел вверх с искрами → оседает
  if(t<.45){oy=-.035*eio(t/.45);M.m0=lerp(M.m0,-.06,.1);M.lookT=[0,-.4]}
  else if(t<.6){oy=.09;M.sparkT=1;M.lookT=[0,.8]}
  else if(t<1.6){oy=.09*(1-eio((t-.6)/1));M.exprT=1}
  else{M.sparkT=0;if(t>2.2){M.exprT=0;M.moment=null}}}
 else if(mo.el==='air'){ // туман: поднимается, рассеивается, собирается
  if(t<2.8){const k=Math.sin(Math.min(t/2.8,1)*Math.PI);oy=.06*k;M.formOv=1-.3*k;M.blurOv=.12*k;M.drops.forEach((d,i)=>{d.lock=1;const a=NOW*1.3+i*1.256;d.x=M.x+Math.cos(a)*M.R*(1.1+.5*k);d.y=M.y+Math.sin(a)*M.R*(.6+.3*k);d.r=M.R*.14*k})}
  else{M.formOv=null;M.blurOv=null;M.drops.forEach(d=>{d.lock=0;d.vx=d.vy=0});M.exprT=1;if(t>3.4){M.exprT=0;M.moment=null}}}
 else{ // земля: сжимается в лепёшку → пружинит вверх → приземляется
  if(t<.6){oy=-.03*eio(t/.6);M.lookT=[0,-.3]}
  else if(t<.75){oy=.1}
  else if(t<1.5){oy=.1*(1-eout((t-.75)/.75))}
  else if(t<1.65){M.v0-=.06;M.exprT=1}
  else if(t>2.3){M.exprT=0;M.moment=null}}
 return[ox,oy]}

/* ---------- действия ---------- */
function toast(txt,col){if(!txt)return;const t=$('#toast');t.querySelector('span').textContent=txt;typo(t);t.querySelector('i').style.background=col||css(LK.b);t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),2600)}
function poke(wx,wy){if(M.mode==='sleep'){wake();return}if(LIFE.W.on)return;if(LIFE.tap())return;if(Math.random()<.6)M.waveT=NOW;
 const qx=(wx-M.x)/M.R,qy=(wy-M.y)/M.R;M.poke=[qx,qy,M.poke[2]];M.pokeV+=.7;M.v0-=.35;
 M.exprT=1;M.blushT=1;M.lookT=[qx*.6,qy*.6];if(CR().els.includes('fire')){M.sparkT=1;after(.5,()=>M.sparkT=0)}
 if(CR().has('dog')){M.wag=NOW}
 clearTimeout(poke.h);poke.h=setTimeout(()=>{M.exprT=0;M.blushT=0},1100)}
function hug(){if(M.mode!=='idle'||LIFE.W.on)return;if(window.MECH)MECH.on('hug');LIFE.hugged();M.v0-=.7;M.exprT=4;M.blushT=1;M.glowP=NOW;toast('Обнимашки','#FF8AB8');setTimeout(()=>{M.exprT=0;M.blushT=0},1900)}
function lookAtW(wx,wy){M.lookT=[cl((wx-M.x)/(M.R*3),-1,1),cl((wy-M.y)/(M.R*3),-1,1)];glanceT=2.5;
 if(CR().has('dog')&&M.mode==='idle'&&!M.act){M.act={k:'rush',t0:NOW,x:cl(wx-M.room*D,-ASP*.55,ASP*.55)}}}
function feed(){const today=new Date().toDateString();if(S.feed.day!==today){S.feed.day=today;S.feed.n=0}
 if(!LIFE.canEat()){toast('Не хочет — сытый','#9BE07A');M.exprT=1;setTimeout(()=>M.exprT=0,700);return}if(LIFE.W.on)return;if(M.act||M.mode!=='idle'){if(M.mode==='sleep')toast('Он спит — тише');return}
 M.act={k:'feed',t0:NOW,who:'me'};}
function partnerFeed(){if(S.feed.n>=2)return;M.act={k:'feed',t0:NOW,who:'her'}}
/* засыпание: потянулся → зевнул → глазки слипаются → сон; небо уходит в закат и ночь */
function sleep(){if(M.mode==='sleep'){wake();return}if(M.act||M.mode!=='idle')return;M.mode='yawn';M.moment=null;M.follow=false;M.formOv=M.blurOv=null;M.sleepZ=0;
 M.v0+=.38;M.lookT=[0,.4];toast('Зевает… пора спать','#8F8BFF');updHud();
 after(.8,()=>{if(M.mode!=='yawn')return;M.exprT=2;M.v0-=.3;M.lookT=[0,-.1]});
 after(1.5,()=>{if(M.mode!=='yawn')return;M.exprT=0;M.v0+=.08});
 after(1.9,()=>{if(M.mode!=='yawn')return;M.exprT=2;M.v0-=.12});
 after(2.6,()=>{if(M.mode!=='yawn')return;M.mode='sleep';S.sleep=true;save();updHud();if(window.MECH)MECH.on('sleep')});}
/* пробуждение: рассвет → глазки открываются → потягушки → подпрыгнул */
function wake(){if(M.mode!=='sleep')return;M.mode='waking';S.sleep=false;save();updHud();
 after(1.1,()=>{if(M.mode!=='waking')return;M.exprT=0;M.v0+=.25;M.lookT=[0,.35]});
 after(1.4,()=>{if(M.mode!=='waking')return;blinkPh=0});
 after(2.0,()=>{if(M.mode!=='waking')return;M.v0+=.45;M.sparkT=1;after(.35,()=>M.sparkT=0)});
 after(2.7,()=>{if(M.mode!=='waking')return;M.mode='idle';M.v0-=.2;M.lookT=[0,0];updHud();toast(skyGoal()>.8?'Доброе утро':'Проснулся','#FFC785');if(window.MECH)MECH.on('wake')});}
function goVisit(){if(M.act||M.mode!=='idle'){if(M.mode==='sleep')toast('Сначала разбуди его');return}const to=1-M.room;M.act={k:'fly',t0:NOW,from:M.room,to,x0:M.x,y0:M.y};CAM.follow=true;}

function stepAct(dt){const a=M.act;if(!a)return null;const t=NOW-a.t0;
 if(a.k==='rush'){const tx=M.room*D+a.x;if(t>1.6){M.act=null;return null}M.wag=NOW;return[tx,homeY()+.02]}
 if(a.k==='feed'){ // капля еды падает сверху, малыш тянется и вбирает
  const d=M.drops[4];const col=a.who==='me'?LK.core:hex(S.me.g==='f'?'#7FB6FF':'#FF8AB8');
  if(t<.05){d.lock=1;d.x=M.x+.02;d.y=M.y+.75;d.vx=d.vy=0;d.r=0;a.col=col}
  M.lookT=[cl((d.x-M.x)*4,-1,1),cl((d.y-M.y)*2,-1,1)];
  if(t<1.4){d.r=lerp(d.r,M.R*.2,.08);const k=eio(t/1.4);d.x=M.x+.02*(1-k);d.y=lerp(M.y+.75,M.y+M.R*.95,k)}
  if(t>.9&&t<1.4)M.ryOv=.025*sm((t-.9)/.3);
  if(t>=1.4&&t<1.9){d.x=lerp(d.x,M.x,.15);d.y=lerp(d.y,M.y+M.R*.3,.15);d.r=lerp(d.r,0,.12);M.ryOv=0;if(!a.ate){a.ate=1;M.v0-=.45;M.exprT=1;M.blushT=.7;LK.core=mix3(LK.core,col,.0)}}
  if(t>=1.9){d.lock=0;d.r=0;M.exprT=0;M.blushT=0;M.act=null;S.feed.n++;LIFE.fed();save();updHud();if(window.MECH)MECH.on('feed',a.who);
   if(a.who==='me'){toast(LIFE.L.food>.85?'Сыт и доволен':'Ням! Ещё бы чуть-чуть',css(LK.b));
    // ДЕМО без сервера: партнёр «тоже позаботился» через пару секунд — чтобы огонёк засчитался
    if(!MECH.info().herToday)setTimeout(()=>{toast(`${her()==='она'?'Она':'Он'} тоже заботится`,S.me.g==='f'?'#7FB6FF':'#FF8AB8');MECH.on('feed','her')},3200)}}
  return null}
 if(a.k==='fly'){ // замах → полёт по дуге → приземление и осмотр
  const x1=a.to*D,y1=homeY();
  if(t<.55){const k=eio(t/.55);M.v0-=.012;M.lookT=[a.to>a.from?1:-1,.1];return[a.x0-(a.to>a.from?1:-1)*.04*k,a.y0-.045*k]}
  const ft=1.7;if(t<.55+ft){const k=eio((t-.55)/ft);const x=lerp(a.x0,x1,k),y=lerp(a.y0,y1,k)+Math.sin(k*Math.PI)*.16;if(!a.mid&&k>.5){a.mid=1;M.room=a.to;updHud()}return[x,y]}
  if(!a.land){a.land=1;M.v0-=.4;M.waveT=NOW+.9;M.lookT=[-.8,0];}
  if(t<.55+ft+.6)return[x1,y1];
  if(t<.55+ft+1.3){M.lookT=[.9,.35];return[x1,y1]}
  M.exprT=1;M.blushT=.6;if(t>.55+ft+2.2){M.exprT=0;M.blushT=0;M.act=null;CAM.follow=false;toast(M.room===0?'Вернулся домой':`В гостях у ${her()==='она'?'неё':'него'}`,css(LK.b))}
  return[x1,y1]}
 return null}

/* ---------- онбординг: сцена ---------- */
const OB={stage:S.stage,t0:0};
function setStage(s){OB.stage=s;OB.t0=NOW;S.stage=s;if(s!=='boot')save();if(typeof onStage==='function')onStage(s)}
function obScene(dt){
 const st=OB.stage,t=NOW-OB.t0;
 if(st==='boot'){
  OBT={a:hex('#C3CCFF'),b:hex('#6A63FF'),ra:hex('#5FF2FF'),rb:hex('#FF5CD6'),core:hex('#FF6FC0')};LK.coreA=.85;LK.mat=0;
  M.rx=0;M.ry=.04;M.Rt=.15;
  const conv=Math.max(.6*Math.sin(cl((t-.8)/1.3,0,1)*Math.PI),sm((t-2.3)/1.0));
  M.drops.forEach((d,i)=>{d.lock=1;const a=t*(.9+i*.23)+i*1.256;const rr=M.R*(1.5+.6*Math.sin(t*.7+i))*(1-conv);d.x=M.x+Math.cos(a)*rr;d.y=M.y+Math.sin(a)*rr*.85;d.r=M.R*(.28+.08*Math.sin(t*1.3+i))*(1-conv*.9)});
  M.formT=t<2.3?.1+.35*conv:t<3.2?.72:t<4.3?.8:.12;M.blurT=t<2.2?.16:t<4.3?.05:.35;
  M.eyeAT=t>3.25&&t<4.25?1:0;if(t>3.6&&t<3.62)blinkPh=0;
  if(t>3.4&&t<3.45){M.v0-=.4;impulse3(1,.5)}
  if(t>4.3){M.Rt=.42;M.ry=.3;}
  SC.obT=1;
  if(t>4.3)$('#boot').style.opacity=0;
  if(t>5.1){M.drops.forEach(d=>{d.lock=0;d.r=0});setStage(nextStage())}
  return}
 M.drops.forEach(d=>{if(!M.act&&!(M.moment&&M.moment.el==='air'))d.lock=0});
 if(st==='hello'||st==='pair'){M.rx=Math.sin(NOW*.3)*.06;M.ry=.32+Math.sin(NOW*.4)*.03;M.Rt=.42;M.formT=.12;M.blurT=.34;M.eyeAT=0;
  OBT={a:hex('#DCE6FF'),b:hex(st==='pair'?'#FF8FC8':'#8F8BFF'),ra:hex('#5FF2FF'),rb:hex('#FF5CD6'),core:hex(st==='pair'?'#8F8BFF':'#FF9AD5')};}
 if(st==='gender'){M.rx=0;M.ry=.32;M.Rt=.1;M.formT=.25;M.blurT=.06;M.eyeAT=0}
 if(st==='test'){M.rx=0;M.ry=-.56+Math.sin(NOW*.8)*.01;M.Rt=.12;M.formT=.3;M.blurT=.05;M.eyeAT=0}
 if(st==='egg'){M.rx=EGG.x;M.ry=EGG.y-.01+.008*Math.sin(NOW*1.4);M.formT=.45+.55*EGG.w;M.blurT=.03;
  M.Rt=EGG.done?.19:.14;M.eyeAT=0;LK.appW=EGG.done?1:sm((EGG.w-.3)/.6)*.8;LK.coreA=.75;}
 if(st==='name'){M.rx=0;M.ry=.12+Math.sin(NOW*.9)*.01;M.Rt=.2;M.formT=1;M.blurT=0;M.eyeAT=1;LK.appW=1;}
}

/* ---------- камера ---------- */
CAM.follow=false;
function stepCam(dt){
 const roomX=(CAM.view!==undefined?CAM.view:M.room)*D;let tx=CAM.follow?M.x-(M.x-Math.round(M.x/D)*D)*0:roomX;if(CAM.follow)tx=M.x;
 if(SC.ob>.5)tx=0;
 const w=CAM.follow?5:4.2;CAM.v+=(w*w*(tx-CAM.x)-2*w*CAM.v)*dt;CAM.x+=CAM.v*dt;
 const k=1-Math.exp(-dt*4);CAM.zoom+=(CAM.zt-CAM.zoom)*k;for(let i=0;i<2;i++){CAM.za[i]+=(CAM.zat[i]-CAM.za[i])*k;CAM.zb[i]+=(CAM.zbt[i]-CAM.zb[i])*k}
 if(window.TAB==='look'){CAM.zbt=[M.x-CAM.x,M.y+.02];}}

/* ---------- кадр ---------- */
let spk=0,fpsA=16,slowN=0,slowT=0,LAST0=0,VIS_T=0,ERRN=0;document.addEventListener('visibilitychange',()=>{VIS_T=performance.now();if(!document.hidden&&SCALE<1&&!SLOWHW){SCALE=1;resize()}});const SLOWHW=SCALE<1;
function frame(now){
 if(!man)requestAnimationFrame(frame);
 const t=(now-T0)/1000;let dt=t-LAST;LAST=t;if(dt>.1||dt<0)dt=.016;NOW=t;
 if(!man){const raw=(t-LAST0)*1000,ok0=LAST0>0&&!document.hidden&&performance.now()-VIS_T>1500;LAST0=t;if(ok0){fpsA=lerp(fpsA,Math.min(raw,400),.12);slowT+=raw/1000;
  // fpsA — среднее время кадра в мс. Разовые рывки (клавиатура, шиты, смена вкладок) качество не роняют: нужно 4 медленных кадра подряд.
  // Пол — 0.55 (0.35 на совсем слабом железе), и качество возвращается само, как только кадры снова ровные.
  spk=raw>140?spk+1:0;const MINS=SLOWHW?.35:.55;
  if(spk>=4&&SCALE>MINS){SCALE=Math.max(MINS,SCALE*.8);resize();spk=0;slowT=0;fpsA=20}
  else if(slowT>1.5){if(fpsA>30&&SCALE>MINS){SCALE=Math.max(MINS,SCALE*.9);resize();fpsA=20}else if(fpsA<19.5&&SCALE<1){SCALE=Math.min(1,SCALE*1.12);resize()}slowT=0}}}
 for(let i=CB.length-1;i>=0;i--)if(NOW>=CB[i].t){const f=CB[i].f;CB.splice(i,1);f()}
 try{
 M.ob=OB.stage!=='home';
 if(M.ob){obScene(dt);if(window.obTick)obTick(dt)}
 else{
  OBT=null;SC.obT=0;LK.appW=lerp(LK.appW,1,.05);LK.coreA=lerp(LK.coreA,.55,.05);LK.headW=1;
  const P=per();M.Rt=.27+.01*(window.MECH?MECH.stage():0);M.formT=1;M.blurT=0;M.eyeAT=1;
  let tgt=stepAct(dt);
  if(!tgt){
   if(M.mode==='sleep'){tgt=[M.room*D+Math.sin(NOW*.1)*.02,homeY()-.03];M.sleepZ=lerp(M.sleepZ,1,.02);}
   else if(LIFE.W.on||LIFE.W.shake){tgt=[M.room*D,homeY()]}
   else if(M.mode==='yawn'||M.mode==='waking'){tgt=[M.room*D,homeY()+(M.mode==='yawn'?-.015:.01)];M.sleepZ=lerp(M.sleepZ,M.mode==='yawn'?.4:0,.03)}
   else if(M.follow){tgt=[cl(M.fx,M.room*D-ASP*.6,M.room*D+ASP*.6),cl(M.fy,FY+M.R*.95,.55)];M.sleepZ=lerp(M.sleepZ,0,.1)}
   else{const w=wander(NOW);const mo=stepMoment();
    // маленький прыжок раз в несколько секунд: присел → прыг → мягко приземлился
    if(!M.hopAt)M.hopAt=NOW+rnd(4,7);let hy=0;M.hopK=0;
    if(!M.moment&&NOW>M.hopAt){const k=NOW-M.hopAt;if(k<.22){hy=-.012*Math.sin(k/.22*Math.PI/2);if(!M.hopSq){M.hopSq=1;M.v0-=.18}}else if(k<.75){const u=(k-.22)/.53;hy=.055*Math.sin(u*Math.PI);M.hopK=Math.sin(u*Math.PI);if(!M.hopUp){M.hopUp=1;M.v0+=.12}}else{M.hopAt=NOW+rnd(isCalm()?7:4,isCalm()?12:8);M.hopSq=M.hopUp=0;M.v0-=.14}}
    tgt=[M.room*D+w[0]+mo[0],homeY()+w[1]+mo[1]+hy];M.sleepZ=lerp(M.sleepZ,0,.1);
    if(NOW>M.nextMoment){if(M.nextMoment>0)startMoment();M.nextMoment=NOW+rnd(isCalm()?32:22,isCalm()?50:36)}}}
  if(M.ryOv)tgt=[tgt[0],tgt[1]+M.ryOv];
  M.rx=tgt[0];M.ry=tgt[1];
  if(M.mode==='idle'&&!M.act&&!M.moment&&!M.follow)stepGlance(dt);
  if(M.mode==='sleep'){M.lookT=[0,-.3]}
  // собака виляет всем телом
  if(M.wag&&NOW-M.wag<1.2&&CR().has('dog')){M.rotT=Math.sin(NOW*11)*.06}else if(!CR().has('bird'))M.rotT=0;
  M.exprT=M.mode==='sleep'?2:(M.exprT===2&&M.mode==='idle')?0:M.exprT;
 }
 // плавные значения
 SC.ob=lerp(SC.ob,SC.obT,1-Math.exp(-dt*1.6));if(Math.abs(SC.ob-SC.obT)<.002)SC.ob=SC.obT;
 SC.dim=lerp(SC.dim,(S.sleep&&!M.ob)?.18:0,1-Math.exp(-dt*2));
 {const g=M.ob?.4:skyGoal();const sp=(M.mode==='yawn'||M.mode==='sleep'||M.mode==='waking')?.2:.35;SKY.d+=cl(g-SKY.d,-sp*dt,sp*dt);}
 const fT=M.formOv!=null?M.formOv:M.formT,bT=M.blurOv!=null?M.blurOv:M.blurT;
 M.form=lerp(M.form,fT,1-Math.exp(-dt*3));M.blur=lerp(M.blur,bT,1-Math.exp(-dt*3));M.eyeA=lerp(M.eyeA,M.eyeAT,1-Math.exp(-dt*7));
 const kr=1-Math.exp(-dt*3.2);const R0=M.R;M.R=lerp(M.R,M.Rt,kr);if(Math.abs(M.R-R0)>.0015)M.v0+=(M.R-R0)*1.5;
 M.blush=lerp(M.blush,M.blushT*(S.look.blush?1:.0),1-Math.exp(-dt*5));M.spark=lerp(M.spark,M.sparkT||0,1-Math.exp(-dt*(M.sparkT?10:3)));
 M.expr=M.exprT;
 M.glow=.35+(M.glowP&&NOW-M.glowP<1.5?.6*Math.sin((NOW-M.glowP)/1.5*Math.PI):0);
 // фиксированные подшаги физики 120 Гц
 ACC+=dt;let n=0;while(ACC>=1/120&&n<12){physStep(1/120);ACC-=1/120;n++}if(n>=12)ACC=0;
 stepBlink(dt);stepLook(dt);stepSky(dt);stepCam(dt);
 if(window.uiTick)uiTick(dt);if(window.LIFE)LIFE.step(dt);
 }catch(e){if(ERRN++<1){console.error(e);try{toast('Сбой: '+String(e&&e.message||e).slice(0,80))}catch(_){}}}
 try{renderAll(NOW)}catch(e){if(ERRN++<2)console.error(e)}
}
window.__tick=(n,ms)=>{for(let i=0;i<n;i++)frame(T0+(LAST+ms/1000)*1000)};
window.__perf=()=>({fps:fpsA,scale:SCALE,w:cv.width,h:cv.height});window.__now=()=>NOW;window.__SKY=SKY;window.__CAM=CAM;window.__rs=()=>renderSheet();window.__sleep=()=>sleep();window.__S=S;window.__M=M;window.__OB=OB;window.__set=setStage;window.__EGG=EGG;
window.__M2=M;window.__setExpr=e=>{M.exprT=e;M.expr=e};

/* =====================================================================
   SofLuv · механика пары
   Забота → искорки ✦ и связь. Связь растит малыша (стадии).
   Серия — дни, когда о малыше позаботились ОБА. Подарки и записки — партнёру.
   Без бэкенда: вторая сторона пока эмулируется (её кормление в демо).
   ===================================================================== */
const MECH=(()=>{
const tdy=()=>new Date().toDateString();
const yst=()=>new Date(Date.now()-864e5).toDateString();
if(!S.mech)S.mech={sp:3,xp:0,streak:{n:0,last:''},day:{d:'',me:{},her:{}},notes:[],gifts:[],seenStage:0};
const Mx=S.mech;
const INF=!(window.CLOUD&&CLOUD.on); // демо без сервера: бесконечные искорки для тестов. С сервером — настоящие
/* огонёк серии (как в тиктоке): день засчитан, когда позаботились ОБА. Пропустили день — огонёк гаснет.
   Сгоревший огонёк можно вернуть один раз в 30 дней, если успеть в течение суток. */
(function checkLost(){const s=Mx.streak;if(s.n>0&&s.last&&s.last!==tdy()&&s.last!==yst()){Mx.lost={n:s.n,at:Date.now()};s.n=0;}})();
function restore(){if(window.CLOUD&&CLOUD.ready()){CLOUD.streakRestore().then(ok=>{if(ok)toast('Огонёк вернулся','#FF9A3C')});return true}const l=Mx.lost;if(!l)return false;const okWindow=Date.now()-l.at<864e5;const okMonth=!Mx.restoredAt||Date.now()-Mx.restoredAt>30*864e5;
 if(!okWindow||!okMonth){toast(okMonth?'Поздно — прошло больше суток':'Возвращать можно раз в 30 дней','#FF8A8A');return false}
 Mx.streak.n=l.n;Mx.streak.last=yst();Mx.lost=null;Mx.restoredAt=Date.now();save();toast(`Огонёк вернулся: ${l.n}`,'#FF9A3C');return true}
function streakInfo(){if(window.CLOUD&&CLOUD.ready()&&S.mech.cloud){const s=S.mech.cloud.streak||{};const d=new Date(),iso=new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);const y=new Date(d.getTime()-864e5-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
  const done=s.last===iso,alive=done||s.last===y,n=alive?(s.n||0):0;const mid=new Date();mid.setHours(24,0,0,0);const left=mid-Date.now();const h=Math.floor(left/36e5),m=Math.floor(left%36e5/6e4);const td=CLOUD.today();
  return{n,done,risk:alive&&!done&&n>0,left:h>0?`${h}ч ${m}м`:`${m}м`,lost:s.lost&&Date.now()-Date.parse(s.lost.at)<864e5?s.lost.n:0,me:td.me,her:td.her,tier:n>=365?4:n>=100?3:n>=30?2:n>=7?1:0}}
 roll();const s=Mx.streak;const done=s.last===tdy();const alive=done||s.last===yst();const n=alive?s.n:0;
 const mid=new Date();mid.setHours(24,0,0,0);const left=mid-Date.now();const h=Math.floor(left/36e5),m=Math.floor(left%36e5/6e4);
 const lost=Mx.lost&&Date.now()-Mx.lost.at<864e5?Mx.lost.n:0;
 return{n,done,risk:alive&&!done&&n>0,left:h>0?`${h}ч ${m}м`:`${m}м`,lost,me:Object.keys(Mx.day.me).length>0,her:Object.keys(Mx.day.her).length>0,
  tier:n>=365?4:n>=100?3:n>=30?2:n>=7?1:0}}
const STAGES=[[0,'Кроха'],[60,'Малыш'],[200,'Подросток'],[500,'Взрослый'],[1000,'Хранитель']];
const RW={feed:{sp:2,xp:6,cap:2,n:'покормил'},sleep:{sp:1,xp:3,cap:1,n:'уложил'},wake:{sp:1,xp:2,cap:1,n:'разбудил'},hug:{sp:1,xp:2,cap:3,n:'обнял'},
 note:{sp:2,xp:6,cap:3,n:'записка'},wash:{sp:2,xp:6,cap:2,n:'помыл'},pet:{sp:1,xp:2,cap:3,n:'погладил'},tickle:{sp:1,xp:2,cap:2,n:'щекотал'},miss:{sp:1,xp:2,cap:2,n:'скучает'},answer:{sp:2,xp:6,cap:1,n:'ответил'},dream:{sp:3,xp:10,cap:3,n:'мечта'},gift:{sp:0,xp:8,cap:5,n:'подарок'}};
function roll(){if(Mx.day.d!==tdy()){Mx.day={d:tdy(),me:{},her:{}}}}
const XP=()=>S.mech.cloud?S.mech.cloud.xp:Mx.xp;
function stage(){let s=0;STAGES.forEach((st,i)=>{if(XP()>=st[0])s=i});return s}
function on(k,who){who=who||'me';if(who==='me'&&(k==='feed'||k==='wash')&&window.PERM)setTimeout(()=>PERM.askPush(),2500);if(who==='me'&&window.CLOUD&&CLOUD.ready()){CLOUD.care(k);if(k==='pet')return}roll();const r=RW[k]||RW.hug;const c=Mx.day[who][k]||0;Mx.day[who][k]=c+1;
 const before=stage();
 if(c<r.cap){Mx.xp+=r.xp;if(who==='me'&&r.sp){Mx.sp+=r.sp;spark(r.sp)}}
 // серия: оба позаботились сегодня
 const both=Object.keys(Mx.day.me).length&&Object.keys(Mx.day.her).length;
 if(both&&Mx.streak.last!==tdy()){Mx.streak.n=Mx.streak.last===yst()?Mx.streak.n+1:1;Mx.streak.last=tdy();Mx.sp+=Math.min(5,Mx.streak.n);
  setTimeout(()=>toast(`Серия ${Mx.streak.n} ${plural(Mx.streak.n,'день','дня','дней')} · +${Math.min(5,Mx.streak.n)} ✦`,'#FFB36B'),1400)}
 const after=stage();if(after>before){setTimeout(()=>{toast(`${S.pet.name||'Малыш'} подрос: ${STAGES[after][1]}`,'#B89BFF');M.v0+=.5;M.sparkT=1;setTimeout(()=>M.sparkT=0,500)},2200)}
 save();if(window.TAB==='us'&&window.US)US.render();}
function spark(n){const b=document.createElement('div');b.className='spk';b.textContent=`+${n} ✦`;document.body.appendChild(b);setTimeout(()=>b.remove(),1500)}
const plural=(n,a,b,c)=>{n=Math.abs(n)%100;const n1=n%10;if(n>10&&n<20)return c;if(n1>1&&n1<5)return b;if(n1===1)return a;return c};
function info(){const s=stage();const cur=STAGES[s][0],nx=STAGES[s+1]?STAGES[s+1][0]:null;roll();
 return{stage:s,name:STAGES[s][1],next:nx?STAGES[s+1][1]:null,k:nx?(XP()-cur)/(nx-cur):1,left:nx?nx-XP():0,sp:INF?Infinity:(S.mech.cloud?S.mech.cloud.sp:Mx.sp),spT:INF?'∞':String(S.mech.cloud?S.mech.cloud.sp:Mx.sp),streak:Mx.streak.last===tdy()||Mx.streak.last===yst()?Mx.streak.n:0,
  meToday:Object.keys(Mx.day.me).length>0,herToday:Object.keys(Mx.day.her).length>0,notes:Mx.notes,gifts:Mx.gifts}}
/* вещь в общий гардероб = подарок малышу (виден обоим, подписан «от кого») */
function buy(c,k,p,n){if(window.CLOUD&&CLOUD.ready()){CLOUD.buy(c,k,p).then(ok=>{if(ok){M.v0-=.45;M.exprT=1;M.blushT=1;setTimeout(()=>{M.exprT=0;M.blushT=0},1400);toast(`${n} — от тебя`,'#B89BFF')}});return true}
 if(!INF&&Mx.sp<p){toast(`Не хватает ✦ — нужно ${p}`,'#FF8A8A');return false}
 if(!INF)Mx.sp-=p;S.wd.own[c+':'+k]='me';S.wd.log.unshift({c,k,n,who:'me',ts:Date.now()});S.wd.log=S.wd.log.slice(0,30);on('gift');
 M.v0-=.45;M.exprT=1;M.blushT=1;setTimeout(()=>{M.exprT=0;M.blushT=0},1400);toast(`${n} — от тебя. ${S.me.g==='f'?'Он':'Она'} тоже увидит`,'#B89BFF');save();return true}
/* записки: малыш относит */
function note(txt){txt=(txt||'').trim();if(!txt)return;Mx.notes.unshift({t:txt,ts:Date.now(),from:'me'});Mx.notes=Mx.notes.slice(0,20);if(window.CLOUD&&CLOUD.ready())CLOUD.sendNote('text',{t:txt});else on('note');save();
 const name=S.pet.name||'Малыш';
 if(M.mode==='idle'&&!M.act&&M.room===0){if(typeof tab==='function')tab('home');setTimeout(()=>{goVisit();toast(`${name} несёт записку`,'#FFD59E')},350)}
 else toast(M.mode==='sleep'?`${name} спит — отнесёт, когда проснётся`:'Записка отправлена','#FFD59E');}
return{on,info,buy,note,stage,STAGES,streakInfo,restore};})();
window.MECH=MECH;

/* =====================================================================
   SofLuv · жизнь малыша
   Голод, чистота, ласка, бодрость — в реальном времени (и пока приложение закрыто).
   Жесты: тап, щекотка (3 тапа), поглаживание (вести пальцем по малышу),
   обнимашка (долгое нажатие), мытьё (тереть пальцем в режиме ванны).
   Пузырь-мысль над малышом показывает самое срочное; тап по нему = сделать.
   ===================================================================== */
const LIFE=(()=>{
const HR=3600e3;
if(!S.life)S.life={food:.75,clean:1,love:.6,energy:.9,t:Date.now()};
const L=S.life;
const RATE={food:1/10,clean:1/30,love:1/14};           // голоден ~2–3 раза за день, мыть ~раз в день           // сколько теряет в час (0..1)
const W={on:false,foam:0,vis:0,pts:[],k:0,shake:0};    // ванна
const P={d:0,last:null,on:false,t:0};                  // поглаживание
let taps=[];let sadT=0,hintT=NOW+120,bubK='';
function tick(){const now=Date.now();const h=(now-L.t)/HR;if(h<=0)return;L.t=now;
 const sl=S.sleep?.5:1;L.food=Math.max(0,L.food-RATE.food*h*sl);L.clean=Math.max(0,L.clean-RATE.clean*h*sl);L.love=Math.max(0,L.love-RATE.love*h*sl);
 if(S.sleep)L.energy=Math.min(1,L.energy+h/6);else L.energy=Math.max(0,L.energy-h/16);}
tick();
function need(){if(M.mode==='sleep')return '';
 if(L.food<.35)return 'food';if(L.clean<.35)return 'wash';if(L.love<.3)return 'love';if(L.energy<.2)return 'sleep';return ''}
const sad=()=>L.food<.15||L.clean<.15||L.love<.12||(window.LDR&&LDR.fighting());
/* ---- действия ---- */
function fed(){L.food=Math.min(1,L.food+.45);save()}
function canEat(){return L.food<.9}
function startWash(){if(M.mode!=='idle'||M.act){if(M.mode==='sleep')toast('Он спит');return}
 if(L.clean>.92){toast('Он и так чистенький');return}
 W.on=true;W.foam=0;W.pts=[];M.follow=false;M.moment=null;M.exprT=3;setTimeout(()=>{if(W.on)M.exprT=0},600);
 if(typeof tab==='function'&&window.TAB!=='home')tab('home');hint('Три пальцем по малышу');updHud()}
function rub(qx,qy,dist){if(!W.on)return;W.foam=Math.min(1.2,W.foam+dist*.9);
 if(Math.hypot(qx-(W.lx||9),qy-(W.ly||9))>.22){W.pts[W.k%6]=[qx,qy,.2+.1*Math.random(),Math.random()*6];W.k++;W.lx=qx;W.ly=qy}
 M.poke=[qx,qy,M.poke[2]];M.pokeV+=dist*2;if(Math.random()<.08)M.v0-=.06;M.exprT=1;}
function rubEnd(){if(!W.on)return;if(W.foam<1){M.exprT=0;return}
 // отряхивается: пена слетает, становится чистым
 W.on=false;W.shake=NOW;M.exprT=6;L.clean=1;save();if(window.MECH)MECH.on('wash');
 setTimeout(()=>{W.pts=[];M.exprT=1;M.sparkT=1;toast(`${S.pet.name||'Малыш'} чистенький`,'#8FD3FF');setTimeout(()=>{M.exprT=0;M.sparkT=0},900)},900);updHud()}
function pet(dist,wx,wy){P.d+=dist;P.t=NOW;if(!P.on){P.on=true;M.exprT=4;M.blushT=1}
 if(P.d>.22){P.d=0;L.love=Math.min(1,L.love+.035);heart(wx,wy);if(Math.random()<.3)M.v0-=.08;save();if(window.MECH)MECH.on('pet')}}
function petEnd(){if(!P.on)return;P.on=false;setTimeout(()=>{if(!P.on){M.exprT=0;M.blushT=0}},700)}
function tap(){const t=NOW;taps=taps.filter(x=>t-x<1.1);taps.push(t);
 if(taps.length>=3){taps=[];M.exprT=6;M.v0-=.5;M.blushT=1;L.love=Math.min(1,L.love+.04);save();if(window.MECH)MECH.on('tickle');clearTimeout(tap.h);tap.h=setTimeout(()=>{M.exprT=0;M.blushT=0},1500);return true}return false}
function hugged(){L.love=Math.min(1,L.love+.15);save();for(let i=0;i<5;i++)setTimeout(()=>heart(M.x+rnd(-.7,.7)*M.R,M.y+rnd(.2,.9)*M.R),i*140)}
const HT=[];function heart(wx,wy){if(HT.length>=8)HT.shift();HT.push({x:wx+rnd(-.05,.05),y:wy,vx:rnd(-.06,.06),t0:NOW,s:rnd(.045,.075)})}
function heartsStep(){for(let i=HT.length-1;i>=0;i--){const h=HT[i],k=(NOW-h.t0)/1.6;if(k>=1){HT.splice(i,1);continue}h.cx=h.x+h.vx*k+Math.sin(k*7+h.s*40)*.015;h.cy=h.y+.28*k;h.a=Math.sin(Math.min(k*4,1)*Math.PI/2)*(1-k*k);h.sz=h.s*(.7+.5*Math.min(k*3,1))}}
/* пузырь над малышом: стекло, иконка, короткий текст. Важное (записка, голос, фото) держится до тапа */
const bubH=(icon,txt,cls)=>`<i class="bi ${cls||''}">${ic(icon)}</i><span>${txt}</span>`;
function hint(txt){const b=$('#bub');b.className='bub txt on';b.innerHTML=bubH('sparkle',txt);b.dataset.k='hint';clearTimeout(hint.h);hint.h=setTimeout(()=>{if(b.dataset.k==='hint'){b.classList.remove('on');b.dataset.k=''}},4200)}
/* подсказки малыша из карточки партнёра: малыш «подслушал» */
function gossip(){const c=window.US&&US.cards?US.cards().her:{};const p=S.me.g==='f'?'он':'она',P2=S.me.g==='f'?'Он':'Она';const name=S.pair.pname||P2;
 const opts=[];const dk=new Date().toDateString();if(S.cycTipDay!==dk){const cn=window.CYC?CYC.nudge():'';const ch=window.CYC?CYC.her():null;const t=cn||(ch&&(ch.ph==='period'||ch.ph==='pms')?CYC.PH[ch.ph].tip:'');if(t){S.cycTipDay=dk;save();return t}}const md=window.LDR?LDR.meetDays():null;if(md!=null)opts.push(md===0?'Сегодня встреча! Я так ждал':`До встречи ${md} ${md%10===1&&md%100!==11?'день':md%10>=2&&md%10<=4&&(md%100<10||md%100>=20)?'дня':'дней'} — я считаю`);if(c.flowers)opts.push(`${name} любит ${c.flowers}`);if(c.wish)opts.push(`${P2} мечтает: ${c.wish}`);if(c.food)opts.push(`${P2} обожает ${c.food}`);if(c.hobby)opts.push(`${P2} увлекается: ${c.hobby}`);
 if(!opts.length)return '';return opts[Math.floor(Math.random()*opts.length)]}
/* ---- кадр ---- */
const ICO={food:'<svg viewBox="0 0 24 24"><path d="M12 3.5c3 3.6 5.5 7 5.5 10a5.5 5.5 0 0 1-11 0c0-3 2.5-6.4 5.5-10z"/></svg>',
 wash:'<svg viewBox="0 0 24 24"><circle cx="9" cy="14" r="4.5"/><circle cx="16.5" cy="8.5" r="3"/><circle cx="17.5" cy="16.5" r="1.6"/></svg>',
 love:'<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.4 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/></svg>',
 sleep:'<svg viewBox="0 0 24 24"><path d="M19.5 14.6A7.8 7.8 0 0 1 9.4 4.5a7.8 7.8 0 1 0 10.1 10.1z"/></svg>'};
function step(dt){if(OB.stage!=='home')return;if(!pushed)showPush();
 if((step.k=(step.k||0)+dt)>2){step.k=0;tick()}
 W.vis=lerp(W.vis,W.on||W.pts.length?Math.min(1,W.foam):0,1-Math.exp(-dt*(W.on?6:2)));
 if(W.shake){const k=NOW-W.shake;if(k<.9){M.rotT=Math.sin(k*38)*.22*(1-k/.9);}else{W.shake=0;M.rotT=0}}
 if(P.on&&NOW-P.t>.35)petEnd();
 // грусть, если о нём забыли
 if(M.mode==='idle'&&!M.act&&M.exprT===0&&!W.on&&!P.on&&sad()){if(NOW>sadT){sadT=NOW+7;M.exprT=5;setTimeout(()=>{if(M.exprT===5)M.exprT=0},3200)}}
 // пузырь-мысль: только на главном экране; на «Мы» и в шитах прячется, но важное не теряется
 const b=$('#bub');if(!b)return;const home=window.TAB==='home'&&!document.querySelector('#uSheet.on,#chat.on,#viewer.on');b.classList.toggle('away',!home);
 const show=home&&M.mode==='idle'&&!M.act&&!W.on&&(CAM.view===undefined||CAM.view===M.room);
 const n=show?need():'';const K=b.dataset.k||'';const keep=K==='inbox'||K==='ldr';
 if(!keep&&K!=='hint'&&(K!=='q'||n)&&(K!=='gossip'||n)){
  if(n!==bubK||(n&&K!==n)){bubK=n;if(n){b.className='bub on ico '+n;b.innerHTML=ICO[n];b.dataset.k=n}else if(K===''||K==='food'||K==='wash'||K==='love'||K==='sleep'){b.classList.remove('on');b.dataset.k=''}}}
 if(show&&!n&&!b.dataset.k&&NOW>hintT&&!(window.TOUR&&TOUR.active())){hintT=NOW+rnd(300,600);if(askQ())return;const gs=gossip();if(gs){b.className='bub txt on';b.innerHTML=bubH('sparkle',gs);b.dataset.k='gossip';setTimeout(()=>{if(b.dataset.k==='gossip'){b.classList.remove('on');b.dataset.k=''}},6000)}}
 if(!show&&!keep&&b.dataset.k&&b.dataset.k!=='hint'&&home){b.classList.remove('on');b.dataset.k='';bubK=''}
 const tx=b.classList.contains('txt');const [x,y]=toScr(M.x+(tx?0:M.R*.92),M.y+M.R*(tx?1.25:1.08));b.style.transform=`translate(${x}px,${y}px) translate(${tx?'-50%':'-20%'},-100%)`;}
function bubTap(){const k=$('#bub').dataset.k;if(k==='ldr'){$('#bub').classList.remove('on');$('#bub').dataset.k='';const t=$('#bub').dataset.t;if(window.US)(t==='q2'?US.openQ2():t==='peace'?US.openPeace():t==='locask'?US.openLoc():US.openHerNow());return}if(k==='inbox'){if(window.MEDIA)MEDIA.unlock();return openInbox()}if(k==='q')return answerQ();if(k==='food')feed();else if(k==='wash')startWash();else if(k==='love')hint('Погладь меня пальцем');else if(k==='sleep')sleep();else if(k==='gossip'){$('#bub').classList.remove('on');$('#bub').dataset.k='';if(window.US)US.openHer()}}
function uniforms(){heartsStep();u4v('uHT',[0,1,2,3,4,5,6,7].map(i=>{const h=HT[i];return h?[h.cx||h.x,h.cy||h.y,h.sz||h.s,h.a||0]:[0,0,0,0]}));u1('uDirt',sm(Math.max(0,(.62-L.clean)/.62)));u1('uFoam',W.vis);
 u4v('uFP',[0,1,2,3,4,5].map(i=>W.pts[i]||[0,0,0,0]));}
/* пуши от малыша: персональные, каждому своё. Правила (на сервере, Supabase Edge Function по крону):
   — не больше 3 в день на человека, тихие часы 23:00–08:00 (кроме огонька в 23:00);
   — потребность: когда голод/чистота/ласка ниже порога, не чаще раза в 4 часа;
   — огонёк: в 20:00 и 23:00, если сегодня ещё не засчитан;
   — партнёр: сразу, когда он позаботился («Она покормила меня — твоя очередь»);
   — записка: сразу; ритуал: 9:00 «доброе утро», 22:30 «спокойной ночи».
   Здесь, без сервера, показываем тот пуш, который пришёл бы сейчас — при входе в приложение. */
function pushNow(){const pet=S.pet.name||'Малыш';const fi=MECH.streakInfo();const pn=S.pair.pname||(S.me.g==='f'?'Он':'Она');const fem=S.me.g!=='f';
 const P=S.push||{};const list=[];
 if(P.fire&&fi.risk)list.push(fi.her&&!fi.me?`${fi.n} ${plural2(fi.n)} под угрозой! ${pn} уже позаботил${fem?'ась':'ся'} — твоя очередь`:`Огонёк ${fi.n} ${plural2(fi.n)} гаснет — зайдите оба до полуночи`);
 if(P.fire&&fi.lost)list.push(`Огонёк погас. Вернуть ${fi.lost} ${plural2(fi.lost)} можно ещё сутки`);
 if(P.need&&L.food<.35)list.push('Я проголодался. Покормишь?');
 if(P.need&&L.clean<.35)list.push('Я весь испачкался… помоешь меня?');
 if(P.need&&L.love<.3)list.push(S.pair.linked?`Скучаю. Погладь меня — и передай ${fem?'ей':'ему'} привет`:'Скучаю. Погладь меня');
 if(P.partner&&fi.her&&!fi.me)list.push(`${pn} уже ${fem?'заходила':'заходил'} ко мне сегодня. А ты?`);
 if(P.ritual&&!list.length){const h=new Date().getHours();list.push(h>=5&&h<12?(S.pair.linked?`Доброе утро! ${pn} уже ${fem?'проснулась':'проснулся'}?`:'Доброе утро! Я проснулся'):(h>=22||h<5)?'Спокойной ночи. Уложишь меня?':`Как ты? Я тут, жду тебя`)}
 return list[0]?{t:pet,b:list[0]}:null}
const plural2=n=>{n=Math.abs(n)%100;const n1=n%10;if(n>10&&n<20)return'дней';if(n1>1&&n1<5)return'дня';if(n1===1)return'день';return'дней'};
let pushed=false;function showPush(){if(pushed||OB.stage!=='home'||window.TAB!=='home'||(window.TOUR&&TOUR.active())||!S.tour||document.querySelector('#uSheet.on'))return;pushed=true;const p=pushNow();if(!p)return;
 const el=$('#push');$('#pushT').textContent=p.t;$('#pushB').textContent=p.b;el.querySelector('i').style.background=`radial-gradient(circle at 35% 30%,${css(LK.a)},${css(LK.b)})`;
 setTimeout(()=>{el.classList.add('on');setTimeout(()=>el.classList.remove('on'),4800)},1200);el.onclick=()=>el.classList.remove('on')}
/* ---------- что делает партнёр (приходит по realtime) ---------- */
const DID={feed:'покормил{a} меня',wash:'помыл{a} меня',hug:'обнял{a} меня',pet:'гладил{a} меня',tickle:'щекотал{a} меня',sleep:'уложил{a} меня спать',wake:'разбудил{a} меня',miss:'передаёт, что скучает',dream:'отметил{a} мечту',answer:'ответил{a} на мой вопрос',visit:'позвал{a} меня в гости',gift:'подарил{a} мне вещь'};
function partnerDid(k){const f=S.me.g!=='f';const nm=S.pair.pname||(f?'Она':'Он');const t=DID[k];if(!t)return;
 if(OB.stage==='home'){if(['hug','miss','gift','visit'].includes(k)&&window.TAB==='home')toast(`${nm} ${t.replace('{a}',f?'а':'')}`,f?'#FF8AB8':'#7FB6FF');if(M.mode==='idle'){M.exprT=1;M.v0-=.35;M.blushT=1;setTimeout(()=>{M.exprT=0;M.blushT=0},1400)}}
 if(typeof updHud==='function')updHud()}
/* ---------- входящее: записка / голосовое / фото — малыш приносит ---------- */
let inbox=[];
function incoming(row){if(window.US&&US.chatAdd(row))return;inbox.push(row);const f=S.me.g!=='f';const w=f?'неё':'него';
 const nm=S.pair.pname||(f?'Она':'Он');const ic0=row.kind==='voice'?'mic':row.kind==='photo'?'image':'mail';
 const txt=(row.kind==='voice'?'Голосовое от ':row.kind==='photo'?'Фото от ':'Записка от ')+(S.pair.pname?pnGen(S.pair.pname):w)+(inbox.length>1?` · ещё ${inbox.length-1}`:'');
 const b=$('#bub');b.className='bub txt on in';b.innerHTML=bubH(ic0,txt,'acc');b.dataset.k='inbox';if(window.US)US.unread();if(M.mode==='idle'){M.exprT=1;M.v0-=.4;setTimeout(()=>M.exprT=0,900)}
 if(navigator.vibrate)navigator.vibrate(40)}
function incomingLdr(b){if(b.type==='cycle')return;const P=S.pair.pname||(S.me.g==='f'?'Он':'Она'),a=S.me.g==='f'?'':'а';
 if(b.type==='mood'){if(window.KIN)KIN.refresh();if(window.TAB==='us'&&window.US)US.render();return}   // настроение — тихо, в статусе над малышом и в «Мы»
 if(b.type==='locask'&&window.GEO&&GEO.state()==='on')return;   // уже делится — не дёргаем
 const txt=b.type==='q2'?`${P} ответил${a} на вопрос дня. Ответь — и увидишь`:b.type==='locask'?`${P} просит включить локацию`:`${P} хочет мириться`;
 const bb=$('#bub');if(bb.dataset.k==='inbox')return;bb.className='bub txt on in';bb.innerHTML=bubH(b.type==='q2'?'circle-help':b.type==='locask'?'map-pin':'heart-handshake',txt,'acc');bb.dataset.k='ldr';bb.dataset.t=b.type;if(M.mode==='idle'){M.exprT=b.type==='peace'?4:1;M.v0-=.35;setTimeout(()=>M.exprT=0,1200)}if(navigator.vibrate)navigator.vibrate([60,80,60])}
async function openInbox(){const row=inbox.shift();const b=$('#bub');b.classList.remove('on');b.dataset.k='';if(!row)return;
 const item={id:row.id,kind:row.kind,row,ts:Date.parse(row.at),who:'her',body:await SEC.dec(row.box)};
 if(row.kind==='photo')MEDIA.view(item);else if(row.kind==='voice')MEDIA.play(item);else if(window.US)US.openChat(row.id);
 if(inbox.length)setTimeout(()=>incoming(inbox.shift()),600)}
/* ---------- вопрос дня: малыш спрашивает — ответ заполняет «Мы» ---------- */
function question(){const d=new Date().toDateString();if(S.qDay===d)return null;const c=window.US?US.cards().me:{};const QF=window.US?US.fields():[];
 const f=QF.find(x=>!c[x[0]]);if(!f)return null;return f}
function askQ(){const dk=new Date().toDateString();if(S.qAsk===dk)return false;const f=question();if(!f)return false;S.qAsk=dk;save();const b=$('#bub');b.className='bub txt on q';const qq=(f[5]||f[1].toLowerCase()+'?');b.innerHTML=bubH('circle-help',qq.charAt(0).toUpperCase()+qq.slice(1));b.dataset.k='q';b.dataset.f=f[0];return true}
function answerQ(){const k=$('#bub').dataset.f;const f=US.fields().find(x=>x[0]===k);if(!f)return;$('#bub').classList.remove('on');$('#bub').dataset.k='';
 US.sheet(`<div class="kk">вопрос дня</div><div class="h2" style="margin-top:8px">${f[5]||f[1]}</div><div class="sub" style="margin-top:6px">Ответ попадёт в твою карточку. ${S.me.g==='f'?'Он':'Она'} увидит — и я буду подсказывать.</div>
  <label class="field" style="margin-top:14px"><input id="qA" maxlength="60" placeholder="${f[2]}"></label><button class="btn dark" id="qOk" style="margin-top:12px">Ответить · +2 ✦</button>`);
 setTimeout(()=>$('#qA').focus(),350);$('#qOk').onclick=()=>{const v=$('#qA').value.trim();if(!v)return;US.answer(k,v);S.qDay=new Date().toDateString();save();US.close();if(window.MECH)MECH.on('answer');M.exprT=4;M.blushT=1;setTimeout(()=>{M.exprT=0;M.blushT=0},1500)}}
window.__life=o=>Object.assign(L,o);
return{incomingLdr,partnerDid,incoming,openInbox,askQ,showPush,pushNow,L,W,P,tick,need,sad,fed,canEat,startWash,rub,rubEnd,pet,petEnd,tap,hugged,step,bubTap,uniforms,hint,gossip};})();
window.LIFE=LIFE;

/* =====================================================================
   SofLuv · пара на расстоянии: то, что держит вместе, когда вы в разных городах.
   — «Сейчас у неё»: её время, погода, расстояние между вами.
   — Как ты сегодня: одно нажатие в день. Партнёр видит и получает подсказку, как быть рядом.
   — Вопрос дня на двоих: ответ партнёра открывается только после твоего.
   — До встречи: обратный отсчёт.
   — Если поссорились: пауза, слова без обвинений, кнопка «мир». Малыш грустит, пока мир не нажмут оба.
   Всё это — зашифрованные записки типа answer: сервер видит только «что-то было», не что именно.
   ===================================================================== */
const LDR=(()=>{
if(!S.ldr)S.ldr={mood:{},q2:{},meet:'',peace:{}};
const D=S.ldr;
const dayKey=()=>{const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const f=()=>S.me.g!=='f';                 // партнёр — она?
/* ---------- настроение ---------- */
const MOODS=[['great','Отлично','#FFB020'],['ok','Нормально','#7BC6FF'],['tired','Устал{a}','#B9A6FF'],['sad','Грустно','#8FA3C8'],['anx','Тревожно','#FF8A8A']];
const CARE={  // одна строка, понятная любому: что сделать
 great:'{P} отлично — порадуйся вместе, расскажи что-то хорошее',
 ok:'Обычный день — короткое «думаю о тебе» сделает его лучше',
 tired:'{P} без сил — не грузи планами, просто «я рядом, отдыхай»',
 sad:'{P} грустно — не советуй, спроси: «поговорим или просто побудем?»',
 anx:'{P} тревожно — позвони и говори спокойно, по шагам'};
function setMood(v){D.mood[dayKey()]=Object.assign(D.mood[dayKey()]||{},{me:v});save();send({type:'mood',v,d:dayKey()});if(window.MECH)MECH.on('answer');
 M.exprT=v==='great'?1:v==='sad'||v==='anx'?5:4;setTimeout(()=>M.exprT=0,1600)}
const moodToday=()=>D.mood[dayKey()]||{};
/* ---------- вопрос дня на двоих ---------- */
const Q2=['Какой момент с {p} ты прокручиваешь в голове чаще всего?','Что ты сделал{a} бы в наш первый день, когда мы снова рядом?','Какая мелочь в {p} тебя трогает больше всего?',
 'Где мы будем через пять лет — опиши один обычный вечер.','Что тебе сложнее всего в расстоянии между нами?','Какая песня — про нас?','Чем ты гордишься в себе в этом месяце?',
 'Что тебе нужно от меня, когда тебе плохо, но ты не говоришь?','Какой у нас был самый смешной момент?','О чём ты мечтаешь, но редко говоришь вслух?','Что бы ты хотел{a} попробовать вместе впервые?',
 'Когда ты впервые понял{a}, что это серьёзно?','Что я делаю, отчего ты чувствуешь себя любимым?','Какой город мы выберем, если жить где угодно?','Что ты делаешь, когда скучаешь по мне?',
 'Какой привычкой {p} ты бы хотел{a} заразиться?','Какой подарок ты помнишь до сих пор — и почему?','Что для тебя «дом»?','О чём ты переживаешь последнее время?',
 'Какой у нас будет идеальный выходной после встречи?','Что ты хочешь, чтобы я знал{b} о твоём детстве?','Чему ты научил{a}ся благодаря нам?','Какое твоё самое тёплое воспоминание этой зимы?',
 'Если бы у нас был ритуал раз в неделю — какой?','Что я могу делать чаще?','Что тебя во мне удивило?','Какая наша общая мечта самая реальная прямо сейчас?','За что ты хочешь сказать мне спасибо сегодня?'];
const qid=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5)%Q2.length;
const fill=s=>s.replace(/\{p\}/g,S.pair.pname||(f()?'неё':'него')).replace(/\{P\}/g,S.pair.pname||(f()?'Ей':'Ему')).replace(/\{a\}/g,S.me.g==='f'?'а':'').replace(/\{b\}/g,f()?'а':'');
const q2Text=()=>fill(Q2[qid()]);
function answerQ2(a){const k=dayKey();D.q2[k]=Object.assign(D.q2[k]||{},{me:a,qid:qid()});save();send({type:'q2',qid:qid(),a,d:k});if(window.MECH)MECH.on('answer')}
const q2Today=()=>D.q2[dayKey()]||{};
/* ---------- до встречи ---------- */
function setMeet(d){D.meet=d||'';save();if(window.CLOUD&&CLOUD.ready())CLOUD.setMeet(D.meet)}
function meetDays(){const m=(window.CLOUD&&CLOUD.ready()&&CLOUD.couple()&&CLOUD.couple().meet)||D.meet;if(!m)return null;const d=Math.ceil((new Date(m+'T00:00:00')-new Date(new Date().toDateString()))/864e5);return d>=0?d:null}
/* ---------- мир после ссоры ---------- */
function peace(){D.peace={me:Date.now(),her:D.peace.her&&Date.now()-D.peace.her<864e5?D.peace.her:0};save();send({type:'peace'});check()}
function check(){const p=D.peace;if(p.me&&p.her&&Math.abs(p.me-p.her)<864e5&&!p.done){p.done=Date.now();save();
 if(OB.stage==='home'){toast('Мир. Вы молодцы','#8FD3FF');M.exprT=4;M.blushT=1;M.v0-=.6;if(window.LIFE)LIFE.hugged();setTimeout(()=>{M.exprT=0;M.blushT=0},2200)}}}
const fighting=()=>{const p=D.peace;return(p.me||p.her)&&!p.done&&Date.now()-Math.max(p.me||0,p.her||0)<864e5};
/* ---------- отправка и приём (зашифрованы) ---------- */
function send(box){if(window.CLOUD&&CLOUD.ready())CLOUD.sendNote('answer',box).catch(()=>{})}
function incoming(box){if(!box||!box.type)return false;if(box.type==='cycle')return window.CYC?CYC.incoming(box):false;
 if(box.type==='cyc'){SEC.decP(box.p).then(b=>{if(b&&window.CYC){CYC.incoming(b);if(window.TAB==='us'&&window.US)US.render()}});return true}const k=box.d||dayKey();
 if(box.type==='mood'){D.mood[k]=Object.assign(D.mood[k]||{},{her:box.v});save();return true}
 if(box.type==='q2'){D.q2[k]=Object.assign(D.q2[k]||{},{her:box.a,qid:box.qid});save();return true}
 if(box.type==='peace'){D.peace.her=Date.now();D.peace.done=0;save();check();return true}
 if(box.type==='locask'){D.locAsk=box.t||Date.now();save();return true}   // половинка просит включить локацию
 return false}
/* ---------- «сейчас у неё»: время, погода, расстояние ---------- */
const WXN={0:'ясно',1:'снег',2:'дождь',5:'облачно',6:'туман',7:'гроза',8:'солнце'};
const WXE={0:'',1:'',2:'',5:'',6:'',7:'',8:''};
function herNow(){const p=window.CLOUD&&CLOUD.partner&&CLOUD.partner();const o={};
 if(p&&p.tz){try{o.time=new Date().toLocaleTimeString('ru-RU',{timeZone:p.tz,hour:'2-digit',minute:'2-digit'});const mine=Intl.DateTimeFormat().resolvedOptions().timeZone;if(p.tz!==mine)o.tzDiff=true}catch(e){}}
 const w=WXR[1];if(w&&w.temp!=null){o.wx=((WXN[w.t]||'')+' '+(w.temp>0?'+':'')+Math.round(w.temp)+'°').trim();o.wxName=WXN[w.t]||''}
 if(window.GEO){const v=GEO.view();if(v.dist)o.dist=v.dist}
 return o}
/* попросить половинку включить локацию — не чаще раза в 3 часа */
function askLoc(){if(D.locAskSent&&Date.now()-D.locAskSent<3*36e5)return false;D.locAskSent=Date.now();save();send({type:'locask',t:Date.now()});return true}
const locAsked=()=>!!D.locAsk&&Date.now()-D.locAsk<864e5;
return{askLoc,locAsked,MOODS,CARE,setMood,moodToday,q2Text,answerQ2,q2Today,setMeet,meetDays,peace,fighting,incoming,herNow,fill,WXN,WXE,dayKey};})();
window.LDR=LDR;

/* =====================================================================
   SofLuv · цикл, как во Flo. Ведёт она — отмечает дни месячных в календаре.
   Из её отметок сами считаются средняя длина цикла и месячных, прогноз, овуляция и фертильные дни.
   Что видит он, решает она: ничего, только фазу (без дат) или всё (календарь).
   Это подсказки для заботы, не медицина и не контрацепция.
   ===================================================================== */
const CYC=(()=>{
if(!S.cycle)S.cycle={start:'',len:28,per:5,share:'full',log:[]};
const C=S.cycle;if(!C.shareSet){C.share='full';C.shareSet=1}   // по умолчанию он видит всё; поменять — в настройкахif(!S.cycHer)S.cycHer=null;      // что прислала она (у него)
const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const today=()=>new Date(new Date().toDateString());
const tISO=()=>iso(today());
const dOf=s=>new Date(s+'T00:00:00');
const addD=(s,n)=>{const d=dOf(s);d.setDate(d.getDate()+n);return iso(d)};
const diffD=(a,b)=>Math.round((dOf(b)-dOf(a))/864e5);
const fmt=s=>dOf(s).toLocaleDateString('ru-RU',{day:'numeric',month:'long'});
// старые данные (одна дата начала) → отмеченные дни
if(!Array.isArray(C.days)){C.days=[];if(C.start)for(let i=0;i<(+C.per||5);i++)C.days.push(addD(C.start,i))}
const PH={
 period:{n:'Месячные',c:'#FF5C86',me:'Береги себя: тепло, вода, меньше планов.',him:'У неё месячные: может болеть и не быть сил. Тёплое, сладкое, меньше планов, больше «я рядом».',tip:'Месячные — будь мягче, предложи тёплое'},
 foll:{n:'Энергия',c:'#FFB23F',me:'Обычно сил больше — хорошее время для дел.',him:'У неё обычно больше энергии — время для планов и долгого созвона.',tip:'Много энергии — зови на созвон и планы'},
 ovu:{n:'Пик',c:'#A970FF',me:'Пик настроения и смелости.',him:'У неё пик настроения — хороший момент для свидания по видео.',tip:'Пик настроения — хороший день для свидания'},
 calm:{n:'Спокойствие',c:'#5FB0FF',me:'Ровная спокойная фаза. Больше уюта.',him:'Спокойная фаза. Уют и внимание лучше громких планов.',tip:'Спокойная фаза — уют лучше громких планов'},
 pms:{n:'Перед месячными',c:'#8C7DFF',me:'Может всё раздражать — это гормоны, не ты.',him:'Перед месячными бывает тревожно и всё раздражает. Не принимай на свой счёт.',tip:'Перед месячными — не спорь, будь терпеливее'}};
/* ---------- модель: из отмеченных дней ---------- */
function model(c){c=c||C;const set=new Set(c.days||[]);const days=[...set].sort();
 const starts=days.filter(d=>!set.has(addD(d,-1)));
 const runs=starts.map(s=>{let n=0;while(set.has(addD(s,n)))n++;return n});
 const gaps=[];for(let i=1;i<starts.length;i++){const g=diffD(starts[i-1],starts[i]);if(g>=20&&g<=45)gaps.push(g)}
 const avg=a=>Math.round(a.reduce((x,y)=>x+y,0)/a.length);
 const len=gaps.length?avg(gaps.slice(-6)):(+c.len||28),per=runs.length?Math.max(2,Math.min(10,avg(runs.slice(-6)))):(+c.per||5);
 const t=tISO();const past=starts.filter(s=>s<=t);const last=past[past.length-1]||'';
 return{set,starts,last,len,per,auto:gaps.length>0}}
function autofill(){const m=model();if(!m.last)return;const t=tISO();const d=diffD(m.last,t);if(d<=0||d>=m.per||(C.endAt&&C.endAt>=m.last))return;let ch=0;for(let i=1;i<=d;i++){const x=addD(m.last,i);if(!C.days.includes(x)){C.days.push(x);ch=1}}if(ch){C.days.sort();syncStart();save()}}
function info(c){if(!c)autofill();const m=model(c);if(!m.last)return null;const L=m.len,P=m.per;
 const diff=diffD(m.last,tISO());const day=diff+1;
 const late=day>L?day-L:0;const next=addD(m.last,L);
 const ov=L-14;const ph=day<=P&&m.set.has(tISO())?'period':day<=P&&!late?'period':late?'pms':day>=L-4?'pms':day>=ov-1&&day<=ov+1?'ovu':day<ov?'foll':'calm';
 return{day,len:L,per:P,ph,next,inDays:late?0:diffD(tISO(),next),late,start:m.last,auto:m.auto}}
/* что за день в календаре: факт / прогноз месячных, фертильно, овуляция */
function dayType(d,c){const m=model(c);if(m.set.has(d))return'per';if(!m.last)return'';const L=m.len,P=m.per;
 const k=Math.floor(diffD(m.last,d)/L);if(k<0)return'';const s=addD(m.last,k*L);const i=diffD(s,d);
 if(i<P&&d>tISO()&&(k>=1||!(c||C).endAt||(c||C).endAt<m.last))return'pred';const ov=L-14;if(i===ov-1)return'ovu';if(i>=ov-6&&i<=ov)return'fert';return''}
function toggleDay(d){const set=new Set(C.days);if(set.has(d))set.delete(d);else{if(d>tISO())return false;set.add(d)}C.days=[...set].sort().slice(-400);syncStart();save();share();return true}
function started(d){d=d||tISO();C.endAt='';const per=model().per;for(let i=0;i<per;i++){const x=addD(d,i);if(x<=tISO()&&!C.days.includes(x))C.days.push(x)}C.days.sort();syncStart();save();share()}
function ended(){const t=tISO();C.endAt=t;C.days=C.days.filter(x=>x<=t);syncStart();save();share()}
function syncStart(){const m=model();C.start=m.last;C.len=m.len;C.per=m.per}
function setCfg(o){Object.assign(C,o);save();share()}
/* календарь месяца: y, m — год и месяц; c — чьи данные (её или присланные ему) */
function month(y,mo,c,edit){const first=new Date(y,mo,1);const off=(first.getDay()+6)%7;const n=new Date(y,mo+1,0).getDate();const t=tISO();
 let h=`<div class="cal">${['пн','вт','ср','чт','пт','сб','вс'].map(x=>`<b>${x}</b>`).join('')}`;for(let i=0;i<off;i++)h+='<i></i>';
 for(let d=1;d<=n;d++){const s=iso(new Date(y,mo,d));const ty=dayType(s,c);h+=`<button class="cd ${ty} ${s===t?'td':''} ${s>t?'fu':''}" data-d="${s}" ${edit?'':'tabindex="-1"'}>${d}</button>`}
 return h+'</div>'}
/* кольцо цикла: каждый день — сегмент, сегодня — бегунок */
function ring(i){const L=i.len,P=i.per,ov=L-14,R0=100,cx=120,cy=120;const pt=a=>[cx+R0*Math.sin(a),cy-R0*Math.cos(a)];let h='';
 for(let d=0;d<L;d++){const a0=(d/L)*2*Math.PI+.012,a1=((d+1)/L)*2*Math.PI-.012;const [x0,y0]=pt(a0),[x1,y1]=pt(a1);
  const col=d<P?'#FF5C86':d===ov-1?'#A970FF':(d>=ov-6&&d<=ov)?'#D8C6FF':'#ECE9F2';h+=`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${R0} ${R0} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="${col}"/>`}
 const td=Math.min(L,i.day)-.5;const [kx,ky]=pt(td/L*2*Math.PI);const pc=PH[i.ph].c;
 return`<svg viewBox="0 0 240 240" class="cyr2"><g fill="none" stroke-width="18" stroke-linecap="butt">${h}</g><circle cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" r="14" fill="#fff" stroke="${pc}" stroke-width="5"/></svg>`}
/* партнёру уходит только то, что она разрешила. Для «только фаза» даты не отправляются */
let lastSent='';
function share(){if(S.me.g!=='f'||!window.CLOUD||!CLOUD.ready())return;const i=info();let box;
 if(C.share==='none'||!i)box={type:'cycle',share:'none'};
 else if(C.share==='phase')box={type:'cycle',share:'phase',ph:i.ph,d:tISO()};
 else box={type:'cycle',share:'full',days:C.days.filter(x=>diffD(x,tISO())<200),len:C.len,per:C.per};
 const k=JSON.stringify(box);if(k===lastSent)return;lastSent=k;CLOUD.sendNote('answer',box).catch(e=>{lastSent='';CLOUD.reportErr('cycle',e)})}
function incoming(b){if(!b||b.type!=='cycle')return false;S.cycHer=b;save();return true}
function herData(){const b=S.cycHer;if(!b||b.share!=='full')return null;if(!b.days&&b.start){const d=[];for(let i=0;i<(+b.per||5);i++)d.push(addD(b.start,i));return{days:d,len:b.len,per:b.per}}return{days:b.days||[],len:b.len,per:b.per}}
function her(){const b=S.cycHer;if(!b||b.share==='none')return null;
 if(b.share==='full'){const i=info(herData());return i&&Object.assign({full:true},i)}
 if(b.d!==tISO())return null;return{ph:b.ph}}   // фаза — только за сегодня, чтобы не устаревала
/* её личная подсказка от малыша */
function nudge(){if(S.me.g!=='f')return'';const i=info();if(!i)return'';
 if(i.late)return`Задержка ${i.late} дн. Отметь, когда начнутся`;
 if(i.ph==='period'&&i.day===1)return'Береги себя сегодня. Тёплый чай?';
 if(i.inDays===2)return'Через 2 дня, похоже, начнутся месячные';
 if(i.ph==='pms')return'Если всё раздражает — это нормально. Я рядом';return''}
return{ring,PH,info,model,dayType,toggleDay,started,ended,setCfg,share,incoming,her,herData,nudge,fmt,addD,iso,tISO,month,C};})();
window.CYC=CYC;

/* =====================================================================
   SofLuv · локация и погода
   — Браузер отдаёт место только пока приложение открыто: при открытии, при возврате и раз в 2 минуты.
     Половинка видит «обновлено N минут назад».
   — Состояния моего места: выключено · ищем · нет доступа (запрещено в телефоне) · не находит · работает.
     «Нет доступа» уходит и половинке — она видит причину и может попросить включить.
   — Погода: координаты округляются до ~10 км и уходят в Open-Meteo.
   ===================================================================== */
const GEO=(()=>{
if(!S.geo||S.geo.lat!==undefined&&S.geo.mode===undefined)S.geo={mode:'off',places:[],pause:0};
const G=S.geo;G.pause=0;if(!G.places)G.places=[];if(G.mode==='area')G.mode='exact';  // точность больше не выбирается: всегда точно
let watch=null,last=null,lastSent=0,partnerBox=null,partnerAt=null;
const R=6371e3,rad=d=>d*Math.PI/180;
function dist(a,b){const dl=rad(b.lat-a.lat),dn=rad(b.lng-a.lng);const h=Math.sin(dl/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
function bearing(a,b){const y=Math.sin(rad(b.lng-a.lng))*Math.cos(rad(b.lat)),x=Math.cos(rad(a.lat))*Math.sin(rad(b.lat))-Math.sin(rad(a.lat))*Math.cos(rad(b.lat))*Math.cos(rad(b.lng-a.lng));return Math.atan2(y,x)}
const fmtD=m=>m<50?'рядом':m<1000?Math.round(m/10)*10+' м':(m/1000).toFixed(m<10000?1:0).replace('.',',')+' км';
const ago=t=>{if(!t)return'';const s=(Date.now()-t)/1000;return s<90?'только что':s<3600?Math.round(s/60)+' мин назад':s<86400?Math.round(s/3600)+' ч назад':'давно'};
function placeOf(p){let best=null;G.places.forEach(pl=>{const d=dist(p,pl);if(d<(pl.r||150)&&(!best||d<best.d))best={n:pl.n,d}});return best?best.n:''}
const paused=()=>G.pause&&Date.now()<G.pause;
function shareBox(p){if(G.mode==='off')return null;if(paused())return{paused:true};
 const round=G.mode==='area';const lat=round?Math.round(p.lat*100)/100:p.lat,lng=round?Math.round(p.lng*100)/100:p.lng;
 return{lat,lng,acc:round?1000:Math.round(p.acc||50),place:'',mode:G.mode}}
function onPos(pos){const p={lat:pos.coords.latitude,lng:pos.coords.longitude,acc:pos.coords.accuracy,t:Date.now()};
 const moved=!last||dist(last,p)>100;last=p;weather(0,p);
 if((moved||Date.now()-lastSent>5*6e4)&&window.CLOUD&&CLOUD.ready()){lastSent=Date.now();const b=shareBox(p);CLOUD.saveGeo(b||{off:true}).catch(()=>{lastSent=0})}
 G.err=0;refreshUI()}
/* ошибка геолокации — говорим человеку, что делать (на iPhone часто выключено для сайтов) */
let deniedSent=0;function onErr(e){const code=e&&e.code||0;if(last&&code!==1)return;   // место уже есть — разовые сбои не считаем
 G.err=code;if(code===1&&window.CLOUD&&CLOUD.ready()&&Date.now()-deniedSent>36e5){deniedSent=Date.now();CLOUD.saveGeo({denied:true}).catch(()=>{})}
 refreshUI();if(window.CLOUD&&code===1)CLOUD.reportErr('geo','denied')}
function refreshUI(){if(window.US){if(US.mapOpen())US.openMap(true);else if(US.locOpen())US.openLoc();else if(window.TAB==='us')US.render()}}
/* состояние моего места — для экранов */
function state(){if(G.mode==='off')return'off';if(last&&Date.now()-last.t<15*6e4)return'on';if(G.err===1)return'denied';if(G.err)return'weak';return last?'on':'search'}
/* включить по нажатию: запрос сразу в жесте (iPhone иначе может не спросить) */
function request(){G.err=0;G.mode='exact';G.userOff=false;save();stop();if(!navigator.geolocation){G.err=2;refreshUI();return}
 navigator.geolocation.getCurrentPosition(onPos,onErr,{enableHighAccuracy:true,maximumAge:0,timeout:20000});
 watch=navigator.geolocation.watchPosition(onPos,onErr,{enableHighAccuracy:true,maximumAge:12e4,timeout:30000});refreshUI()}
/* браузер сообщает, разрешено ли место. Разрешили в настройках — сразу начинаем */
/* место уже разрешено в телефоне, а человек сам не выключал — включаем молча, без вопросов */
try{navigator.permissions&&navigator.permissions.query({name:'geolocation'}).then(p=>{const f=()=>{
 if(p.state==='denied'){G.err=1}
 else if(p.state==='granted'&&G.mode==='off'&&!G.userOff){G.err=0;G.mode='exact';save();if(OB.stage==='home')start()}
 else if(G.err===1){G.err=0;if(G.mode!=='off')start()}
 refreshUI()};f();p.onchange=f}).catch(()=>{})}catch(e){}
function start(){if(!navigator.geolocation||G.mode==='off'){weatherByIP();return}
 navigator.geolocation.getCurrentPosition(onPos,onErr,{enableHighAccuracy:G.mode==='exact',maximumAge:6e4,timeout:15000});
 if(watch==null)watch=navigator.geolocation.watchPosition(onPos,onErr,{enableHighAccuracy:G.mode==='exact',maximumAge:12e4,timeout:20000})}
/* сервер стал доступен позже, чем пришло место — отправляем сразу */
function flush(){if(last&&G.mode!=='off'&&window.CLOUD&&CLOUD.ready()){lastSent=Date.now();CLOUD.saveGeo(shareBox(last)||{off:true}).catch(()=>{lastSent=0})}}
function stop(){if(watch!=null){navigator.geolocation.clearWatch(watch);watch=null}}
async function setMode(m){G.mode=m;G.userOff=m==='off';save();if(m==='off'){stop();G.err=0;if(window.CLOUD&&CLOUD.ready())CLOUD.saveGeo({off:true}).catch(()=>{})}else{stop();start()}}
function setPause(ms){G.pause=ms?Date.now()+ms:0;save();if(last&&window.CLOUD&&CLOUD.ready())CLOUD.saveGeo(shareBox(last)||{off:true})}
function addPlace(n){if(!last)return false;G.places=G.places.filter(p=>p.n!==n);G.places.push({n,lat:last.lat,lng:last.lng,r:150});save();if(window.CLOUD&&CLOUD.ready())CLOUD.saveGeo(shareBox(last)||{off:true});return true}
function partner(box,at){partnerBox=box;partnerAt=at?Date.parse(at):null;if(box&&box.lat)weather(1,box)}
function view(){const me=last,pb=partnerBox;const v={pState:'none',state:state(),me:!!me,mode:G.mode,paused:paused(),places:G.places,meAgo:me?ago(me.t):'',meAcc:me?me.acc||0:0};
 v.meP=me?{lat:me.lat,lng:me.lng}:null;if(pb){v.pOff=!!pb.off;v.pDenied=!!pb.denied;v.pState=pb.denied?'denied':pb.off?'off':pb.lat?(partnerAt&&Date.now()-partnerAt>864e5?'old':'on'):'none';v.herP=pb.lat?{lat:pb.lat,lng:pb.lng,acc:pb.acc}:null;v.pAt=partnerAt;v.pPaused=!!pb.paused;v.pPlace=pb.place||'';v.pAgo=ago(partnerAt);
  if(me&&pb.lat){v.dist=fmtD(dist(me,pb));v.bear=bearing(me,pb);v.meters=dist(me,pb)}}
 return v}
/* ---------- погода ---------- */
const WMO=c=>c<=1?0:c<=3?5:c<=48?6:c<=67?2:c<=77?1:c<=82?2:c<=86?1:7;    // → тип эффекта в шейдере
const wxAt=[0,0];
async function weather(i,p){if(Date.now()-wxAt[i]<20*6e4)return;wxAt[i]=Date.now();
 const lat=Math.round(p.lat*10)/10,lng=Math.round(p.lng*10)/10;
 try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=weather_code,temperature_2m,is_day`);const j=await r.json();
  const c=j.current;let t=WMO(c.weather_code);if(t===0&&c.is_day)t=8;WXR[i].t=t;WXR[i].temp=c.temperature_2m;WXR[i].code=c.weather_code;if(i===0&&window.CLOUD)CLOUD.saveWx(WXR[0])}catch(e){}}
async function weatherByIP(){} // без локации погоду не угадываем — остаётся ясное небо
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&G.mode!=='off'&&OB.stage==='home')start()});
setInterval(()=>{if(document.visibilityState==='visible'&&G.mode!=='off'&&last&&Date.now()-last.t>2*6e4)start()},6e4);
return{state,request,flush,start,stop,setMode,setPause,addPlace,partner,view,fmtD,ago,G};})();
window.GEO=GEO;

/* =====================================================================
   SofLuv · голосовые и фото. Малыш их «приносит» партнёру.
   Файл уходит в приватное хранилище Supabase: открыть его могут только двое в паре (и модерация).
   В демо-режиме (без сервера) всё хранится в IndexedDB этого телефона.
   ===================================================================== */
const MEDIA=(()=>{
{const v=document.getElementById('viewer');if(v&&v.parentElement!==document.body)document.body.appendChild(v)}   // просмотр — поверх всего, включая шиты
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open('sofluv-media',1);r.onupgradeneeded=()=>r.result.createObjectStore('m');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function put(k,v){const d=await idb();return new Promise(res=>{const t=d.transaction('m','readwrite');t.objectStore('m').put(v,k);t.oncomplete=res})}
async function get(k){const d=await idb();return new Promise(res=>{const r=d.transaction('m').objectStore('m').get(k);r.onsuccess=()=>res(r.result)})}
if(!S.feedL)S.feedL=[];                                   // локальная лента: {id,kind,ts,who,body}
/* ---------- голос ---------- */
// mp4/AAC первым: его играют и iPhone, и Android. webm — только если mp4 записать нельзя (старый Firefox).
let rec=null,stream=null,chunks=[],recT0=0,stopTimer=0;
const pickMime=()=>['audio/mp4;codecs=mp4a.40.2','audio/mp4','audio/webm;codecs=opus','audio/webm'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(m))||'';
function killStream(){if(stream){stream.getTracks().forEach(t=>{try{t.stop()}catch(e){}});stream=null}}   // гасим микрофон — у iPhone пропадает оранжевая точка
async function recStart(){if(!navigator.mediaDevices||!window.MediaRecorder)throw new Error('Запись голоса не поддерживается этим браузером');
 killStream();stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});const mime=pickMime();
 try{rec=new MediaRecorder(stream,mime?{mimeType:mime,audioBitsPerSecond:48000}:undefined)}catch(e){killStream();throw e}
 chunks=[];rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};recT0=Date.now();rec.start(250);
 clearTimeout(stopTimer);stopTimer=setTimeout(()=>{if(rec&&rec.state==='recording'){toast('Максимум 60 секунд');recStop().then(r=>{recStop.last=r})}},60000);return true}
function recStop(){clearTimeout(stopTimer);return new Promise(res=>{if(!rec){killStream();return res(null)}const r=rec;rec=null;
 const fin=()=>{killStream();const type=(r.mimeType||'audio/mp4').split(';')[0];const blob=new Blob(chunks,{type});res(blob.size?{blob,mime:type,dur:Math.round((Date.now()-recT0)/100)/10}:null)};
 r.onstop=fin;r.onerror=fin;try{if(r.state!=='inactive')r.stop();else fin()}catch(e){fin()}})}
function recCancel(){clearTimeout(stopTimer);if(rec){try{rec.onstop=null;rec.stop()}catch(e){}rec=null}killStream()}
const recording=()=>!!rec;
/* ---------- фото: сжимаем до 1600 px, превью 24 px для размытого «проявления» ---------- */
async function photo(file){if(file.size>40e6)throw new Error('Файл больше 40 МБ');let bmp;try{bmp=await createImageBitmap(file)}catch(e){bmp=await new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>rej(new Error('Этот формат фото не открывается'));im.src=URL.createObjectURL(file)})}const s=Math.min(1,1600/Math.max(bmp.width,bmp.height));const w=Math.round(bmp.width*s),h=Math.round(bmp.height*s);
 const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(bmp,0,0,w,h);const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));
 const t=document.createElement('canvas');const ts=24/Math.max(w,h);t.width=Math.max(1,Math.round(w*ts));t.height=Math.max(1,Math.round(h*ts));t.getContext('2d').drawImage(c,0,0,t.width,t.height);
 return{blob,mime:'image/jpeg',w,h,thumb:t.toDataURL('image/jpeg',.6)}}
/* ---------- отправка ---------- */
async function send(kind,payload,blob){
 if(window.CLOUD&&CLOUD.ready()){const n=await CLOUD.sendNote(kind,payload,blob?await blob.arrayBuffer():null);return n}
 const id='l'+Date.now();if(blob)await put(id,blob);S.feedL.unshift({id,kind,ts:Date.now(),who:'me',body:payload});S.feedL=S.feedL.slice(0,60);save();if(window.MECH)MECH.on(kind==='text'?'note':'note');return{id}}
async function list(lim,before,noAns){if(window.CLOUD&&CLOUD.ready()){const rows=await CLOUD.listNotes(lim||40,before,noAns);return Promise.all(rows.map(async r=>({id:r.id,kind:r.kind,ts:Date.parse(r.at),who:r.who===CLOUD.me().id?'me':'her',row:r,body:await SEC.dec(r.box)})))}
 return before?[]:(S.feedL||[])}
async function blobOf(item){if(item.row){const o=await CLOUD.openNote(item.row);return o.blob}return await get(item.id)}
/* ---------- проигрывание ----------
   iPhone разрешает звук только прямо в момент нажатия. Расшифровка — это await, поэтому:
   в момент тапа «будим» постоянный <audio> (тихий звук) и AudioContext, а после расшифровки ставим src и играем. */
const AU=new Audio();AU.preload='auto';AU.setAttribute('playsinline','');let ac=null,an=null,playing=null,curUrl='',onTick=null;
const SILENT='data:audio/wav;base64,UklGRsQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';
function unlock(){try{if(!AU.src||AU.src.startsWith('data:')){AU.src=SILENT;AU.play().catch(()=>{})}}catch(e){}
 try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();const src=ac.createMediaElementSource(AU);an=ac.createAnalyser();an.fftSize=256;src.connect(an);an.connect(ac.destination)}if(ac.state==='suspended')ac.resume()}catch(e){an=null}}
function stop(){try{AU.pause()}catch(e){}if(playing&&playing.onEnd)playing.onEnd();playing=null;M.exprT=0}
async function play(item,ui){unlock();if(playing&&playing.id===item.id){stop();return}stop();const me={id:item.id,onEnd:ui&&ui.end};playing=me;ui&&ui.load&&ui.load();
 let blob=null,err=null;try{blob=await blobOf(item)}catch(e){err=e}if(playing!==me)return;
 if(!blob){stop();toast(err&&err.message||'Не удалось открыть голосовое');if(err&&window.CLOUD)CLOUD.reportErr('voice-open',err);return}
 if(curUrl)URL.revokeObjectURL(curUrl);curUrl=URL.createObjectURL(blob);AU.src=curUrl;
 const buf=new Uint8Array(128);let raf=0;
 const tick=()=>{if(playing!==me)return;if(an){an.getByteTimeDomainData(buf);let m=0;for(const v of buf)m=Math.max(m,Math.abs(v-128));if(m>14&&window.TAB==='home'){M.v0-=m/900;M.exprT=1}}
  ui&&ui.prog&&AU.duration&&isFinite(AU.duration)&&ui.prog(AU.currentTime/AU.duration,AU.currentTime);raf=requestAnimationFrame(tick)};
 AU.onended=()=>{cancelAnimationFrame(raf);if(playing===me)stop()};
 try{await AU.play();ui&&ui.start&&ui.start();tick()}
 catch(e){cancelAnimationFrame(raf);stop();toast(/NotSupported|decode/i.test(String(e&&e.name)+String(e&&e.message))?'Этот телефон не умеет такой формат звука — обнови iOS':'Нажми ещё раз, чтобы послушать')}}
/* ---------- просмотр фото как в Instagram / Telegram ----------
   свайп вбок — соседнее фото, щипок или двойной тап — приблизить, свайп вниз — закрыть,
   кнопка — сохранить в «Фото» (на iPhone через «Поделиться → Сохранить изображение»). */
function gallery(list,idx,opt){opt=opt||{};const v=$('#viewer');if(!v||!list.length)return;let i=Math.max(0,Math.min(list.length-1,idx||0));
 const own=new Map(),cache=opt.cache||new Map();let z=1,px=0,py=0,ui=true;
 v.innerHTML=`<div class="vb"></div><div class="vst"><img alt="" draggable="false"></div><div class="vtop"><button class="vx" aria-label="Закрыть">${ic('x')}</button><div class="vcap"><b></b><small></small></div><button class="vsv" aria-label="Сохранить">${ic('download')}</button></div><div class="vload">${ic('loader-circle')}</div><div class="verr">Фото не открылось</div>`;
 v.className='on gal';document.body.classList.add('vwon');
 const img=v.querySelector('img'),bg=v.querySelector('.vb'),st=v.querySelector('.vst');
 const key=it=>it.id||it._k||(it._k='k'+Math.random());
 const apply=(anim)=>{img.style.transition=anim?'transform .3s cubic-bezier(.2,.8,.2,1)':'none';img.style.transform=`translate(${px}px,${py}px) scale(${z})`};
 async function url(it){const k=key(it);if(cache.has(k))return cache.get(k);if(own.has(k))return own.get(k);
  let u='';if(it._src){const r=await it._src;u=r instanceof Blob?URL.createObjectURL(r):r}else{const b=await blobOf(it);if(!b)throw new Error('empty');u=URL.createObjectURL(b)}
  own.set(k,u);return u}
 async function show(n){i=n;const it=list[i];z=1;px=0;py=0;apply(false);v.classList.remove('err');img.classList.remove('in');img.removeAttribute('src');
  const th=it.thumb||it.body&&it.body.thumb||'';bg.style.backgroundImage=th?`url(${th})`:'none';
  v.querySelector('.vcap b').textContent=list.length>1?`${i+1} из ${list.length}`:'';v.querySelector('.vcap small').textContent=opt.cap&&it.ts?opt.cap(it):'';
  v.classList.add('ld');try{const u=await url(it);if(i!==n)return;img.onload=()=>{v.classList.remove('ld');img.classList.add('in')};img.onerror=()=>{v.classList.remove('ld');v.classList.add('err')};img.src=u}
  catch(e){if(i!==n)return;v.classList.remove('ld');v.classList.add('err');if(window.CLOUD)CLOUD.reportErr('photo-open',e)}
  [i-1,i+1].forEach(j=>{if(list[j])url(list[j]).catch(()=>{})})}   // соседние — заранее
 const close=()=>{v.classList.add('out');document.body.classList.remove('vwon');document.removeEventListener('keydown',kd);
  setTimeout(()=>{v.className='';v.innerHTML='';own.forEach(u=>{if(u.startsWith('blob:'))URL.revokeObjectURL(u)})},280)};
 const go=d=>{const n=i+d;if(n<0||n>=list.length){px=0;apply(true);return}img.style.transition='transform .22s ease-in,opacity .22s';img.style.transform=`translateX(${-d*innerWidth}px)`;img.style.opacity='0';setTimeout(()=>{img.style.opacity='';show(n)},200)};
 const kd=e=>{if(e.key==='Escape')close();if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};document.addEventListener('keydown',kd);
 v.querySelector('.vx').onclick=e=>{e.stopPropagation();close()};
 v.querySelector('.vsv').onclick=e=>{e.stopPropagation();savePhoto(list[i],img.src)};
 // жесты
 const P=new Map();let s0=null,moved=false,lastTap=0;
 st.onpointerdown=e=>{st.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY});const ps=[...P.values()];moved=false;
  s0={z,px,py,x:ps[0].x,y:ps[0].y,d:ps.length>1?Math.hypot(ps[0].x-ps[1].x,ps[0].y-ps[1].y):0,cx:ps.length>1?(ps[0].x+ps[1].x)/2:0,cy:ps.length>1?(ps[0].y+ps[1].y)/2:0}};
 st.onpointermove=e=>{if(!P.has(e.pointerId)||!s0)return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});const ps=[...P.values()];const dx=ps[0].x-s0.x,dy=ps[0].y-s0.y;if(Math.hypot(dx,dy)>6)moved=true;
  if(ps.length>1&&s0.d){z=Math.max(1,Math.min(5,s0.z*Math.hypot(ps[0].x-ps[1].x,ps[0].y-ps[1].y)/s0.d));px=s0.px;py=s0.py;apply(false);return}
  if(z>1){px=s0.px+dx;py=s0.py+dy;apply(false);return}
  if(Math.abs(dy)>Math.abs(dx)&&dy>0){py=dy;px=0;apply(false);v.style.setProperty('--fade',Math.max(.2,1-dy/400))}else{px=dx;py=0;apply(false)}};
 st.onpointerup=st.onpointercancel=e=>{P.delete(e.pointerId);if(P.size)return;const dx=px-(s0?s0.px:0),dy=py;
  if(!moved){const now=Date.now();if(now-lastTap<300){z=z>1?1:2.5;px=0;py=0;apply(true);lastTap=0}else{lastTap=now;setTimeout(()=>{if(lastTap&&Date.now()-lastTap>=280&&z===1){ui=!ui;v.classList.toggle('noui',!ui)}},300)}s0=null;return}
  if(z>1){const m=(z-1)*innerWidth/2,mh=(z-1)*innerHeight/2;px=Math.max(-m,Math.min(m,px));py=Math.max(-mh,Math.min(mh,py));apply(true);s0=null;return}
  v.style.setProperty('--fade',1);
  if(dy>110)close();else if(dx<-70)go(1);else if(dx>70)go(-1);else{px=0;py=0;apply(true)}s0=null};
 show(i)}
/* сохранить фото: iPhone — через «Поделиться», остальное — скачивание */
async function savePhoto(it,u){try{if(!u)throw 0;const b=await (await fetch(u)).blob();const f=new File([b],`SofLuv-${new Date(it&&it.ts||Date.now()).toISOString().slice(0,10)}.jpg`,{type:b.type||'image/jpeg'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);toast('Сохранено')}
 catch(e){if(e&&e.name==='AbortError')return;toast('Фото ещё не загрузилось')}}
async function saveItem(it){try{const b=await blobOf(it);await savePhoto(it,URL.createObjectURL(b))}catch(e){toast('Не получилось сохранить')}}
function view(item){gallery([item],0)}
function showImage(src,thumb){gallery([{_src:src,thumb}],0)}
return{gallery,save:saveItem,showImage,recStart,recStop,recCancel,stop,unlock,recording,photo,send,list,play,view,blobOf};})();
window.MEDIA=MEDIA;

/* =====================================================================
   SofLuv · обучение при первом входе. Подсвечивает одно место за раз, можно пропустить.
   Потом его можно пройти снова: «Мы» → Настройки → «Показать обучение».
   ===================================================================== */
const TOUR=(()=>{
const her=()=>S.me.g==='f'?'он':'она',Her=()=>S.me.g==='f'?'Он':'Она';
const steps=()=>[
 {el:()=>null,at:'pet',t:`Это ${S.pet.name||'малыш'}`,b:'Он один на вас двоих. Погладь его — веди пальцем по нему. Три быстрых тапа — щекотка, долгое нажатие — обнимашка.'},
 {el:()=>$('#aFeed .ci'),t:'Он правда голодает',b:'Корми хотя бы раз в день. Когда нужно, на кнопке загорается точка, а над ним всплывает пузырь.'},
 {el:()=>$('#aWash .ci'),t:'И пачкается',b:'Нажми «Помыть» и три пальцем по малышу — появится пена, он отряхнётся и заблестит.'},
 {el:()=>$('#fire'),t:'Огонёк — это вы вдвоём',b:`Он растёт каждый день, когда о малыше позаботились оба — ты и ${her()}. Пропустите день — погаснет.`},
 {el:()=>$('#nav button[data-t="us"]'),t:'«Мы» — ваше пространство',b:`Записки, голосовые и фото, которые малыш отнесёт ${S.me.g==='f'?'ему':'ей'}. Где вы сейчас. Что ${her()} любит и о чём мечтает.`},
 {el:()=>$('#nav button[data-t="look"]'),t:'Гардероб общий',b:'Любая вещь, которую ты купишь малышу за искорки ✦, — подарок от тебя. Подписан, видят оба.'}];
let i=0,on=false;
function place(){const s=steps()[i];const o=$('#tour');const el=s.el();const hole=o.querySelector('.hole');let r;
 if(el){const b=el.getBoundingClientRect();r={x:b.left-8,y:b.top-8,w:b.width+16,h:b.height+16}}
 else{const p=toScr(M.x,M.y),q=toScr(M.x+M.R*1.35,M.y);const rr=q[0]-p[0];r={x:p[0]-rr,y:p[1]-rr,w:rr*2,h:rr*2}}
 Object.assign(hole.style,{left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px',borderRadius:Math.min(r.w,r.h)/2+'px'});
 const c=o.querySelector('.tc');c.querySelector('.n').textContent=`${i+1} / ${steps().length}`;c.querySelector('b').textContent=s.t;c.querySelector('p').textContent=s.b;
 const below=r.y+r.h/2<innerHeight*.5;c.style.top=below?(r.y+r.h+16)+'px':'auto';c.style.bottom=below?'auto':(innerHeight-r.y+16)+'px';
 o.querySelector('.go').textContent=i===steps().length-1?'Начать':'Дальше';typo(c)}
function start(force){if(on||(!force&&S.tour))return;if(OB.stage!=='home')return;on=true;i=0;if(typeof tab==='function')tab('home');
 const o=$('#tour');o.classList.add('on');place();
 o.querySelector('.go').onclick=e=>{e.stopPropagation();i++;if(i>=steps().length)end();else place()};
 o.querySelector('.sk').onclick=e=>{e.stopPropagation();end()}}
function end(){on=false;S.tour=1;save();$('#tour').classList.remove('on');setTimeout(()=>{if(NAME.state()==='choose')NAME.maybeAsk();else if(window.PERM)PERM.askGeo()},900)}
/* старт только когда малыш полностью появился: форма, глаза, небо, стекло и шрифты на месте */
let wIv=0;function whenReady(){clearInterval(wIv);if(S.tour){setTimeout(()=>NAME.maybeAsk(),1500);return}const t0=performance.now();
 wIv=setInterval(()=>{if(OB.stage!=='home'){clearInterval(wIv);return}
  const app=$('#app'),dk=$('#aFeed .ci');const r=dk?dk.getBoundingClientRect():{width:0,bottom:0};
  const ok=performance.now()-t0>1600&&M.form>.97&&M.eyeA>.95&&SC.ob<.02&&!document.body.classList.contains('nogl')&&(!document.fonts||document.fonts.status==='loaded')
   &&+getComputedStyle(app).opacity>.99&&r.width>0&&r.bottom<=innerHeight&&!document.querySelector('#uSheet.on');
  if(ok){clearInterval(wIv);start()}},250)}
addEventListener('resize',()=>{if(on)place()});
return{start,end,whenReady,active:()=>on};})();
window.TOUR=TOUR;

/* =====================================================================
   SofLuv · разрешения: спрашиваем по-человечески и вовремя, не в лоб при входе.
   Локация — после обучения, объясняем через погоду и расстояние. Место — точное, шифруется на телефоне.
   Уведомления — после первой заботы, когда понятно зачем. На iPhone сначала «на экран Домой».
   ===================================================================== */
const PERM=(()=>{
const P=()=>S.me.g==='f'?'он':'она',Pd=()=>S.me.g==='f'?'ему':'ей',Pg=()=>S.me.g==='f'?'его':'её';
const isIOS=/iPhone|iPad|iPod/.test(navigator.userAgent),standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
function askGeo(force){if(!force&&(S.permGeo||GEO.G.mode!=='off'))return;S.permGeo=1;save();const pet=S.pet.name||'Малыш';
 US.sheet(`<div class="pic geo"></div><div class="h2" style="margin-top:14px">Погода в вашем небе</div>
  <div class="sub" style="margin-top:10px">Чтобы в твоей половине неба шёл тот же дождь, что за окном, а ${P()} видел${S.me.g==='f'?'':'а'}, сколько между вами километров и который у тебя час.</div>
  <div class="pl"><div>Только пока приложение открыто — батарея не страдает</div><div>Видит только ${P()}</div><div>Выключить — в любой момент</div></div>
  <button class="btn dark" id="pgOk" style="margin-top:16px">Включить</button><button class="btn ghost" id="pgNo">Не сейчас</button>`);
 $('#pgOk').onclick=async()=>{US.close();if(!navigator.geolocation){toast('Геолокация недоступна');return}
  GEO.request();setTimeout(()=>{if(GEO.state()==='denied')US.openLoc()},1500)};   // отказ — сразу показываем, как разрешить
 $('#pgNo').onclick=()=>US.close()}
function deniedGeo(){US.sheet(`<div class="h2">Доступ к месту выключен</div><div class="sub" style="margin-top:10px">${isIOS?'Настройки → Конфиденциальность → Службы геолокации → Safari (или SofLuv) → «При использовании».':'Нажми на значок замка в адресной строке → Разрешения → Местоположение → Разрешить.'} Потом вернись сюда.</div><button class="btn dark" id="dgOk" style="margin-top:16px">Понятно</button>`);$('#dgOk').onclick=()=>US.close()}
function askPush(force){if(!window.CLOUD||!CLOUD.ready())return;if(!force&&(S.permPush||('Notification' in window&&Notification.permission!=='default')))return;S.permPush=1;save();const pet=S.pet.name||'Малыш';
 if(pushState()!=='ask'){openPush();return}
 US.sheet(`<div class="pic push"></div><div class="h2" style="margin-top:14px">${pet} будет тебе писать</div>
  <div class="sub" style="margin-top:10px">Когда проголодается, когда ${P()} о нём позаботил${S.me.g==='f'?'ся':'ась'}, когда у ${Pg()} пошёл снег, и если огонёк вот-вот погаснет.</div>
  <div class="pl"><div>Сообщения — сразу, как в мессенджере</div><div>Остальное — не больше 3 в день, ночью молчит</div></div>
  <button class="btn dark" id="ppOk" style="margin-top:16px">Включить</button><button class="btn ghost" id="ppNo">Позже</button>`);
 $('#ppOk').onclick=()=>turnOn(true);$('#ppNo').onclick=()=>US.close()}
/* ---------- уведомления: одно понятное состояние и что нажать ---------- */
const iosV=()=>{const m=navigator.userAgent.match(/OS (\d+)_(\d+)/);return m?+m[1]+ +m[2]/100:99};
function pushState(){
 if(isIOS&&!standalone())return iosV()<16.04?'old':'browser';
 if(!('Notification' in window)||!('serviceWorker' in navigator)||!('PushManager' in window))return isIOS?'old':'nosup';
 const p=Notification.permission;return p==='granted'?'on':p==='denied'?'denied':'ask'}
const PUSHT={on:['Включены','Сообщения и малыш будут приходить на этот телефон'],ask:['Выключены','Нажми «Включить» и разреши в окошке телефона'],
 denied:['Запрещены в телефоне','Разреши в настройках — это минута'],browser:['Нужна иконка на экране «Домой»','На iPhone уведомления приходят только в приложение с иконки'],
 old:['Телефон не умеет','Нужна iOS 16.4 или новее — обнови iPhone'],nosup:['Этот браузер не умеет','Открой SofLuv в Chrome (Android) или Safari (iPhone)']};
function pushOpen(){return !!document.querySelector('#uSheet.on #pushS')}
function openPush(){const st=pushState();const [t1,t2]=PUSHT[st];
 const steps=st==='browser'?`<ol class="steps"><li>Внизу Safari нажми <strong>«Поделиться»</strong> (квадрат со стрелкой)</li><li><strong>«На экран Домой»</strong> → включи <strong>«Открывать как веб‑приложение»</strong> → <strong>«Добавить»</strong></li><li>Открой SofLuv <strong>с иконки</strong>, войди по почте и включи уведомления</li></ol><div class="fine3">Иконка уже есть, а ты снова видишь это? Значит открываешь из Safari, а не с иконки — или иконка добавлена без «веб‑приложения». Удали её и добавь заново.</div>`
  :st==='denied'?(isIOS?`<ol class="steps"><li>Открой <strong>Настройки</strong> iPhone → <strong>Уведомления</strong></li><li>Найди в списке <strong>SofLuv</strong> → включи <strong>«Допуск уведомлений»</strong></li><li>Вернись сюда и нажми «Проверить»</li></ol><div class="fine3">Нет SofLuv в списке — удали иконку с экрана «Домой», добавь заново и включи уведомления.</div>`
   :`<ol class="steps"><li>Нажми на замок слева от адреса сайта (или подержи иконку SofLuv → «О приложении»)</li><li><strong>Уведомления</strong> → <strong>Разрешить</strong></li><li>Вернись сюда и нажми «Проверить»</li></ol>`):'';
 US.sheet(`<div class="kk">уведомления</div><div id="pushS" class="locst ${st==='on'?'on':st==='ask'?'off':'denied'}"><span class="ld"></span><div><div class="h2">${t1}</div><div class="c">${t2}</div></div></div>
  ${steps}
  ${st==='ask'?`<button class="btn dark" id="puOn">${ic('bell','sm')}Включить</button>`:st==='on'?`<button class="btn dark" id="puTest">Проверить — прислать себе</button>`:st==='denied'?`<button class="btn dark" id="puRe">Проверить</button>`:''}
  ${st==='on'?'<button class="btn ghost" id="puWhat">Что приходит</button>':''}`);
 const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};
 on('puOn',()=>turnOn(false));on('puRe',()=>{if(pushState()==='denied')toast('Пока запрещено — проверь шаги выше');else openPush()});on('puTest',testPush);on('puWhat',()=>{US.close();setTimeout(()=>US.openSettings&&US.openSettings(),260)})}
/* включить: запрос разрешения прямо в нажатии (iPhone иначе молчит) */
async function turnOn(fromAsk){try{await CLOUD.enablePush();toast('Уведомления включены ✓');S.permPush=1;save();if(fromAsk)US.close();else openPush();if(window.US&&window.TAB==='us'&&!US.sheetOpen())US.render()}
 catch(e){if(window.CLOUD)CLOUD.reportErr('push-on',e);openPush();toast(pushState()==='ask'?'Окошко закрылось без ответа — нажми «Включить» ещё раз':pushState()==='on'?'Разрешение есть, но сервер не ответил — проверь интернет и нажми ещё раз':'')}}
/* проверка: настоящий пуш через сервер — тот же путь, что у сообщений */
async function testPush(){if(pushState()!=='on'){openPush();return}
 const b=document.getElementById('puTest');if(b){b.disabled=true;b.textContent='Отправляем…'}
 try{let r=await CLOUD.pushTest();if(r&&r.subs===0){await CLOUD.enablePush();r=await CLOUD.pushTest()}
  if(!r)throw new Error('nofn');
  if(r.error==='often')toast('Уже отправили — подожди полминуты');
  else if(r.ok>0)toast('Отправили — придёт через пару секунд. Не пришло? Сверни приложение и проверь режим «Не беспокоить»');
  else{await CLOUD.enablePush();toast('Подписка обновлена — нажми «Проверить» ещё раз')}}
 catch(e){try{const reg=await navigator.serviceWorker.ready;await reg.showNotification('SofLuv',{body:'Уведомления на этом телефоне работают',icon:'icons/icon-192.png'});toast('Показали проверочное уведомление')}catch(_){toast('Телефон не показал уведомление — проверь настройки')}}
 finally{if(b){b.disabled=false;b.textContent='Проверить — прислать себе'}}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')return;if(pushOpen())openPush();if(pushState()==='on'&&window.CLOUD&&CLOUD.ready())CLOUD.syncPush&&CLOUD.syncPush()});
return{askGeo,askPush,testPush,openPush,pushState,pushOpen,PUSHT,isIOS,standalone};})();
window.PERM=PERM;

/* =====================================================================
   SofLuv · интерфейс: онбординг, главный экран, шиты
   ===================================================================== */
const STEPS={hello:'#stHello',code:'#stCode',gender:'#stGender',test:'#stTest',egg:'#stEgg',name:'#stName'};
function onStage(s){
 Object.entries(STEPS).forEach(([k,sel])=>$(sel).classList.toggle('on',k===s));
 $('#app').classList.toggle('on',s==='home');
 if(s==='hello'){OBB.c=[hex('#C9DCFF'),hex('#FFD3E6'),hex('#E3D7FF')];}
 if(s==='gender')startGender();
 if(s==='test')startTest();
 if(s==='egg')startEgg();
 if(s==='name')startName();
 typo($(STEPS[s]||'#app'));
 if(STEPS[s])$$(STEPS[s]+' .sub').forEach(e=>typeIn(e,s==='hello'?.9:.45));
 if(s==='home'){SC.obT=0;M.x=M.room*D;CAM.x=M.room*D;updHud();if(window.GEO&&GEO.G.mode!=='off')GEO.start();TOUR.whenReady();setTimeout(()=>NAME.finalized(),2500);}
}

/* текст подзаголовка появляется по словам — как будто его сейчас пишет нейросеть */
function typeIn(el,delay){if(!el||!el.textContent.trim())return;el.classList.add('typed');let k=0;const step=.055;
 const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const parts=c.nodeValue.split(/(\s+)/);const f=document.createDocumentFragment();
   parts.forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(p));return}const sp=document.createElement('span');sp.className='tk';sp.style.setProperty('--d',(delay+k*step).toFixed(3)+'s');sp.textContent=p;k++;f.appendChild(sp)});
   c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})};
 walk(el);const cu=document.createElement('i');cu.className='cur';cu.style.setProperty('--d',(delay+k*step).toFixed(3)+'s');el.appendChild(cu)}
/* куда вести после загрузки: по тому, что уже сделано */
function nextStage(){if(CLOUD.on&&!CLOUD.me())return'hello';
 if(!S.me.name)return'hello';if(!S.me.g)return'gender';if(!(S.ans&&S.ans.face!==undefined))return'test';
 const cp=CLOUD.ready()?CLOUD.couple():null;
 if(cp){const pp=cp.pet||{};if(pp.name&&(!pp.prop||(pp.prop||{})[CLOUD.me().id]))return'home';return cp.egg&&cp.egg.hatched?'name':'egg'}
 const p=S.pet||{};if(p.name&&(!p.prop||p.prop.me))return'home';return S.egg&&S.egg.hatched?'name':'egg'}
/* ---------- привет: имя + почта (вход кодом из письма — бесплатно в Supabase) ---------- */
const inName=$('#inName'),inEmail=$('#inEmail');
inName.value=S.me.name||'';inEmail.value=S.me.email||'';
if(!CLOUD.on){$('#emailF').classList.add('hide');}
const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const chkHello=()=>{if(CLOUD.on)$('#emailF').classList.toggle('hide',!!CLOUD.me());$('#helloGo').disabled=inName.value.trim().length<1||(CLOUD.on&&!CLOUD.me()&&!emailOk(inEmail.value.trim()))};
inName.oninput=chkHello;inEmail.oninput=chkHello;chkHello();
let otpWait=0;
async function sendOtp(){const e=inEmail.value.trim();$('#codeS').textContent=`Отправили код на ${e}. Если нет — загляни в «Спам»`;
 try{await CLOUD.sendCode(e);otpWait=Date.now()}catch(err){toast(/rate/i.test(err.message)?'Слишком часто — подожди минуту':'Не получилось отправить код');throw err}}
$('#helloGo').onclick=async()=>{S.terms=3;S.me.name=inName.value.trim();S.me.email=inEmail.value.trim()||S.me.email;document.activeElement.blur();M.v0-=.3;save();
 if(!CLOUD.on){setStage(nextStage());return}
 if(CLOUD.me()){const b=$('#helloGo');b.disabled=true;try{await CLOUD.ensureCouple();await CLOUD.saveName(S.me.name).catch(()=>{})}catch(e){}b.disabled=false;setStage(nextStage());return}  // уже вошёл по ссылке из письма
 const b=$('#helloGo');b.disabled=true;b.textContent='Отправляем…';try{await sendOtp();setStage('code')}catch(e){}b.textContent='Дальше';chkHello()};
const inOtp=$('#inOtp');inOtp.oninput=()=>{inOtp.value=inOtp.value.replace(/\D/g,'').slice(0,8);$('#otpGo').disabled=inOtp.value.length<6&&!CLOUD.me()};
$('#otpGo').onclick=async()=>{const b=$('#otpGo');b.disabled=true;b.textContent='Проверяем…';
 if(!CLOUD.me())try{await CLOUD.verify(S.me.email,inOtp.value)}catch(e){const m=String(e&&e.message||e);toast(/expired|invalid/i.test(m)?'Код не подошёл или устарел — возьми из последнего письма':/rate|many/i.test(m)?'Слишком много попыток — подожди минуту':'Не вошли: '+m.slice(0,70));inOtp.value='';b.textContent='Войти';return}
 b.textContent='Входим…';try{await CLOUD.ensureCouple();await CLOUD.saveName(S.me.name).catch(()=>{});await CLOUD.saveBasics().catch(()=>{})}catch(e){toast('Вошли, но пара не создалась: '+String(e&&e.message||e).slice(0,120)+'. Нажми «Войти» ещё раз');b.textContent='Войти';b.disabled=false;return}
 b.textContent='Войти';setStage(nextStage())};
$('#otpAgain').onclick=async()=>{if(Date.now()-otpWait<60000){toast('Можно через минуту');return}try{await sendOtp();toast('Отправили новый код')}catch(e){}};

/* ---------- пол ---------- */
function startGender(){const xs=[-ASP*.5,ASP*.5];
 ORB[0].c=hex('#5FA4FF');ORB[1].c=hex('#FF7DB5');[0,1].forEach(i=>{const o=ORB[i];o.x=o.bx=xs[i];o.y=o.by=-.12;o.tx=o.x;o.ty=o.y;o.r=.001;o.at=1;o.fly=0;o.rt=.24;});
 OBT={a:hex('#E6ECFF'),b:hex('#A9A3FF'),ra:hex('#5FF2FF'),rb:hex('#FF5CD6'),core:hex('#FFB3D9')};
 $('#gM').classList.remove('hide');$('#gF').classList.remove('hide');}
function pickGender(g){if(S.me.g&&OB.stage!=='gender')return;S.me.g=g;CLOUD.saveBasics();const i=g==='m'?0:1;
 S.sky=[skyFor(g),skyFor(g==='f'?'m':'f')];
 $('#gM').classList.add('hide');$('#gF').classList.add('hide');
 ORB[1-i].at=0;flyOrb(i,()=>{OBT.b=mix3(OBT.b,ORB[i].c,.6);setStage('test')});
}
$('#gM').onclick=()=>pickGender('m');$('#gF').onclick=()=>pickGender('f');
function flyOrb(i,done){const o=ORB[i];o.fly=NOW;o.x0=o.x;o.y0=o.y;o.r0=o.r;o.done=done;}

/* ---------- тест ---------- */
const Q=g=>{const m=g!=='f';const p=m?'она':'он';return[
 {k:'el',q:'Где тебе спокойнее всего?',o:[['water','У воды','море, дождь','#3E9BFF'],['fire','У огня','тепло, свечи','#FF7A4D'],['air','На крыше','ветер, небо','#8D78FF'],['earth','В лесу','мох, трава','#3DBF7E']]},
 {k:'anim',q:m?'Кого бы ты забрал домой первым?':'Кого бы ты забрала домой первой?',o:[['cat','Кота','','#FF6FA8'],['dog','Пса','','#FFA43D'],['bird','Птицу','','#27C3F0'],['otter','Выдру','','#A27BE0']]},
 {k:'temp',q:'Идеальное воскресенье — это…',o:[['calm','Плед и кино','','#9A7CFF'],['calm','Долгая прогулка','','#2EC48A'],['lively','Друзья и движ','','#FF8352'],['lively','Сорваться куда-то','','#3D8BFF']]},
 {k:'elP',q:m?'А она — больше про…':'А он — больше про…',o:[['water','Глубину','как вода','#3E9BFF'],['fire','Огонь','яркость','#FF7A4D'],['air','Лёгкость','как воздух','#8D78FF'],['earth','Опору','как земля','#3DBF7E']]},
 {k:'face',q:m?'Что ты замечаешь в ней первым?':'Что тебя в нём успокаивает?',o:m?[[0,'Глаза','','#4FA8FF'],[1,'Улыбку','','#FF6FA8'],[2,'Смех','','#FFB020']]:[[0,'Голос','','#4FA8FF'],[1,'Объятия','','#FF6FA8'],[2,'Юмор','','#FFB020']]}]};
const SLOTS={4:[[-.5,.2],[.5,.2],[-.5,-.2],[.5,-.2]],3:[[-.5,.14],[.5,.14],[0,-.24]]};
let QI=0,QS=null,qLock=false;
function startTest(){QS=Q(S.me.g);QI=0;S.ans={};$('#tprog').innerHTML=QS.map(()=>'<i></i>').join('');
 OBT=OBT||{a:hex('#E6ECFF'),b:hex('#A9A3FF'),ra:hex('#5FF2FF'),rb:hex('#FF5CD6'),core:hex('#FFB3D9')};showQ();}
function showQ(){const q=QS[QI];qLock=false;
 $$('#tprog i').forEach((e,i)=>e.className=i<QI?'done':i===QI?'on':'');
 $('#tcount').textContent=`вопрос ${QI+1} из ${QS.length}`;
 $('#tq').innerHTML=q.q.split(' ').map((w,i)=>`<span style="animation-delay:${i*.07}s">${w}</span>`).join(' ');
 const sl=SLOTS[q.o.length];const W2=$('#words');W2.innerHTML='';
 q.o.forEach((o,i)=>{const orb=ORB[i];orb.c=hex(o[3]);orb.x=orb.bx=sl[i][0]*ASP*1.02;orb.y=orb.by=sl[i][1];orb.r=.001;orb.rt=q.o.length>3?.17:.19;orb.at=1;orb.fly=0;orb.bornAt=NOW+.25+i*.12;
  const b=document.createElement('button');b.className='word in';b.style.animationDelay=(.3+i*.12)+'s';b.innerHTML=o[1]+(o[2]?`<small>${o[2]}</small>`:'');b.onclick=()=>pick(i);W2.appendChild(b);orb.el=b;});
 for(let i=q.o.length;i<5;i++){ORB[i].at=0;ORB[i].el=null}
 }
function pick(i){if(qLock)return;qLock=true;const q=QS[QI],o=q.o[i];S.ans[q.k]=o[0];
 ORB.forEach((orb,k)=>{if(orb.el)orb.el.classList.add('gone');if(k!==i)orb.at=0});
 flyOrb(i,()=>{ // материя впитывает ответ
  M.v0-=.5;impulse3(rnd(0,6),.7);
  if(q.k==='el'){const e=EL[o[0]];OBT.a=hex(e.a);OBT.b=hex(e.b);OBT.ra=hex(e.ra);OBT.rb=hex(e.rb);LK.mat=e.mat}
  if(q.k==='anim'){LK.appW=.35}
  if(q.k==='temp'){M.v2[0]+=o[0]==='lively'?.4:.15}
  if(q.k==='elP'){OBT.core=hex(EL[o[0]].core);LK.coreA=.8}
  if(q.k==='face'){M.sparkT=.6;setTimeout(()=>M.sparkT=0,500)}
  QI++;if(QI<QS.length)setTimeout(showQ,260);else setTimeout(()=>{CLOUD.saveBasics();$('#words').innerHTML='';$$('#tprog i').forEach(e=>e.className='done');setStage('egg')},300);});}

/* ---------- яйцо ---------- */
const today=()=>new Date().toDateString();
function startEgg(){EGG.x=0;EGG.y=.06;EGG.r=.27;EGG.at=1;EGG.liq=1;EGG.done=false;EGG.h=0;EGG.sent=0;
 if(!S.egg)S.egg={me:0,her:0};
 if(CLOUD.ready()){const e=CLOUD.couple().egg||{},mine=CLOUD.side()===0?'a':'b',hers=mine==='a'?'b':'a';S.egg.me=Math.max(S.egg.me||0,+e[mine]||0);S.egg.her=S.pair.linked?+e[hers]||0:0}
 EGG.w=S.egg.me||0;EGG.wh=S.egg.her||0;{const lt=lookTarget();OBT=Object.assign({},lt);}
 $('#eggT').textContent='Согрей его';
 $('#eggS').textContent=S.pair.linked?'Держи палец на яйце. Он вылупится, когда погреете вы оба — каждый у себя.':'Держи палец на яйце. Вылупится, когда погреет и твоя половинка.';
 $('#eggPanel').classList.toggle('solo',false);$('#eggNote').textContent='каждый греет со своего телефона, в любое время';
 $('#epHerN').textContent=S.pair.pname||(her()==='она'?'Она':'Он');$('#eggDemoN').textContent=her();
 ['#eggPanel','#eggNote'].forEach(s=>$(s).classList.remove('hide'));eggUI();}
let eggHoldT=0;
function eggUI(){const pm=Math.round(EGG.w*100),ph=Math.round(EGG.wh*100);
 $('#ringMe').style.setProperty('--p',pm);$('#ringHer').style.setProperty('--p',ph);$('#ringMe').classList.toggle('full',pm>=100);$('#ringHer').classList.toggle('full',ph>=100);
 const H=her()==='она';
 $('#epMe').textContent=EGG.w>=1?'погрел'+(S.me.g==='f'?'а':'')+' ✓':EGG.hold?(EGG.w<.5?'тёплое… слышит тебя':'шевелится!'):EGG.w>0?`${pm}% · держи ещё`:'держи палец на яйце';
 $('#epHer').textContent=EGG.wh>=1?(H?'погрела ✓':'погрел ✓'):EGG.wh>0?`греет… ${ph}%`:(S.pair.linked?(H?'ещё не грела':'ещё не грел'):(H?'ещё не пришла':'ещё не пришёл'));
 const showDemo=!CLOUD.on&&EGG.w>=1&&EGG.wh<=0&&!EGG.herOn;$('#eggDemo').classList.toggle('hide',!showDemo);$('#eggInv').classList.toggle('hide',!(CLOUD.on&&!S.pair.linked&&EGG.w>=1&&!EGG.done));$('#eggJoin').classList.toggle('hide',!(CLOUD.on&&!S.pair.linked&&!EGG.done));
 if(EGG.w>=1&&EGG.wh<1&&!EGG.done){$('#eggT').textContent='Твоя часть — есть';$('#eggS').textContent=S.pair.linked?`Теперь ${H?'она':'он'} — со своего телефона, когда удобно. Как только погреет, он вылупится у вас обоих.`:`Теперь позови ${H?'её':'его'}. ${H?'Она':'Он'} войдёт по ссылке, погреет со своего телефона — и малыш вылупится у вас обоих.`}}
$('#eggInv').onclick=()=>US.openInvite();$('#eggJoin').onclick=()=>US.openJoin();
$('#eggDemo').onclick=()=>{if(!S.pair.linked)US.demoLink();EGG.herOn=true;EGG.palm2=[.55,-.15,0];M.v0-=.3;eggUI()};
function eggTick(dt){if(OB.stage!=='egg')return;
 if(CLOUD.ready()&&S.pair.linked){const e=CLOUD.couple().egg||{};const ps=CLOUD.side()===0?'b':'a';
  const v=e.hatched?1:+e[ps]||0;if(v>EGG.wh){EGG.wh=v;EGG.palm2=[.55,-.15,1];setTimeout(()=>EGG.palm2[2]=0,1500)}
  }
 if(CLOUD.ready()&&EGG.w>=1&&!EGG.sent){EGG.sent=1;CLOUD.warmEgg(1)}
 EGG.a=lerp(EGG.a,EGG.at,1-Math.exp(-dt*2.5));EGG.liq=lerp(EGG.liq,(EGG.hold||EGG.herOn)?.35:.12,1-Math.exp(-dt*1.5));
 EGG.palm[2]=lerp(EGG.palm[2],EGG.hold&&EGG.w<1?1:0,1-Math.exp(-dt*5));EGG.palm2[2]=lerp(EGG.palm2[2],EGG.herOn&&EGG.wh<1?1:0,1-Math.exp(-dt*4));
 const warmT=(EGG.w+EGG.wh)/2;
 if(EGG.hold&&!EGG.done&&EGG.w<1){EGG.w=Math.min(1,EGG.w+dt/4.5);eggHoldT+=dt;
  if(eggHoldT>.7){eggHoldT=0;impulse3(rnd(0,6),.25+EGG.w*.3);M.v0-=.15;}
  M.rx=EGG.x+EGG.palm[0]*EGG.r*.18;M.ry=EGG.y+EGG.palm[1]*EGG.r*.12;M.lookT=[EGG.palm[0],EGG.palm[1]];
  S.egg.me=EGG.w;S.egg.day=today();if(EGG.w>=1){save();M.exprT=1;setTimeout(()=>M.exprT=0,900)}}
 if(EGG.herOn&&!EGG.done&&EGG.wh<1){EGG.wh=Math.min(1,EGG.wh+dt/3.4);EGG.palm2[0]=.55+.08*Math.sin(NOW*1.3);EGG.palm2[1]=-.15+.06*Math.cos(NOW*1.1);
  eggHoldT+=dt;if(eggHoldT>.8){eggHoldT=0;impulse3(rnd(0,6),.3);M.v0-=.12}
  M.rx=EGG.x+EGG.palm2[0]*EGG.r*.18;M.ry=EGG.y+EGG.palm2[1]*EGG.r*.12;M.lookT=[EGG.palm2[0],EGG.palm2[1]];S.egg.her=EGG.wh;}
 EGG.wDisp=warmT;
 if(!EGG.done)eggUI();
 if(EGG.w>=1&&EGG.wh>=1&&!EGG.done){EGG.done=true;S.egg.hatched=true;EGG.hold=false;EGG.herOn=false;EGG.hT=NOW+.4;save();['#eggPanel','#eggNote','#eggDemo'].forEach(s=>$(s).classList.add('hide'));$('#eggT').textContent=S.pair.linked?'Вы согрели его вдвоём':'Ты его согрел'+(S.me.g==='f'?'а':'');$('#eggS').textContent='';}
 if(EGG.done){const k=(NOW-EGG.hT)/1.3;EGG.h=cl(k,0,1);if(k>.15&&!EGG.burst){EGG.burst=1;M.v0+=.5;impulse2(Math.PI/2,.25);impulse3(1,.6);LK.appW=1;$('#eggT').textContent='Он проснулся'}
  if(k>.5)EGG.at=0;if(k>.75&&!EGG.smile){EGG.smile=1;M.exprT=1;M.blushT=1;setTimeout(()=>{M.exprT=0;M.blushT=0},1300)}
  if(k>2.1&&OB.stage==='egg')setStage('name');}}
window.obTick=dt=>{eggTick(dt);orbTick(dt)};
function orbTick(dt){ORB.forEach(o=>{
 if(o.fly){const k=eio((NOW-o.fly)/.75);o.x=lerp(o.x0,M.x,k);o.y=lerp(o.y0,M.y,k);o.r=lerp(o.r0,.04,k);if(k>=1){o.fly=0;o.at=0;o.a=0;o.r=.001;o.bx=null;if(o.done){const f=o.done;o.done=null;f()}}}
 else if(!o.bornAt||NOW>o.bornAt)o.r=lerp(o.r,o.at?o.rt||.16:o.r,1-Math.exp(-dt*3));
 o.a=lerp(o.a,(o.at&&(!o.bornAt||NOW>o.bornAt))?1:0,1-Math.exp(-dt*(o.at?3:5)));
 if(!o.fly&&o.at&&o.bx!=null){o.x=o.bx+Math.sin(NOW*.6+o.c[0]*9)*.012;o.y=o.by+Math.cos(NOW*.5+o.c[1]*9)*.01}
 if(o.el){const s=toScr(o.x,o.y);const hw=(o.el.offsetWidth||120)/2;o.el.style.left=cl(s[0],hw+4,W-hw-4)+'px';o.el.style.top=s[1]+'px'}});
 if(OB.stage==='gender'){[['#gM',0],['#gF',1]].forEach(([sel,i])=>{const s=toScr(ORB[i].x,ORB[i].y);const e=$(sel);e.style.left=s[0]+'px';e.style.top=s[1]+'px'})}}

/* ---------- имя: предлагаешь своё, половинка — своё ---------- */
const NAMES={water:['Капля','Бульк','Мими','Лу'],fire:['Искра','Уголёк','Пых','Сола'],air:['Облачко','Пух','Фью','Ним'],earth:['Мох','Тофу','Гуми','Боб']};
function startName(){OBT=Object.assign({},lookTarget());KIN.reset();
 const p=S.pet||{};const hp=p.prop&&p.prop.her;const nm=S.pair.pname||(S.me.g==='f'?'Он':'Она');const sx=S.pair.pg==='m'||(!S.pair.pg&&S.me.g==='f')?'':'а';
 $('#nmH').textContent='Как назовём?';
 $('#nmS').textContent=!S.pair.linked?'Половинка тоже сможет предложить своё, когда присоединится. Выберете вместе.':hp?`${nm} уже предложил${sx} имя. Согласись или предложи своё — выберете вдвоём.`:`${nm} тоже предложит своё — выберете вдвоём.`;
 $('#nmHer').classList.toggle('hide',!hp);if(hp){$('#nmHerN').textContent=`«${hp}»`;$('#nmHerS').textContent=`предлагает ${nm} · нажми, если нравится`}
 const pool=[...new Set(CR().els.flatMap(k=>NAMES[k]||[]))].filter(n=>n!==hp).slice(0,5);
 $('#sugg').innerHTML=pool.map(n=>`<button>${n}</button>`).join('');
 $$('#sugg button').forEach(b=>b.onclick=()=>{$('#inPet').value=b.textContent;chkName()});chkName()}
const chkName=()=>$('#nameGo').disabled=$('#inPet').value.trim().length<1;$('#inPet').oninput=chkName;
async function nameDone(n){M.waveT=NOW+1.2;document.activeElement.blur();if(!S.pet.born)S.pet.born=Date.now();
 if(CLOUD.ready())CLOUD.setPet({born:S.pet.born},S.look);await NAME.propose(n);save();setStage('home')}
$('#nameGo').onclick=()=>nameDone($('#inPet').value);
$('#nmHer').onclick=()=>nameDone(S.pet.prop.her);
/* ---------- главный экран ---------- */
function daysTogether(){const d=S.pair.since?new Date(S.pair.since):new Date(Date.now()-214*864e5);return Math.max(1,Math.floor((Date.now()-d)/864e5))}
/* «Алина» → «Алины», «Даниил» → «Даниила»: родительный падеж для подписи «в гостях у …» */
function pnGen(n){n=String(n).trim();if(/[ая]$/i.test(n))return n.slice(0,-1)+(/[гкхжчшщ]а$/i.test(n)||/я$/i.test(n)?'и':'ы');if(/й$/i.test(n))return n.slice(0,-1)+'я';if(/ь$/i.test(n))return n.slice(0,-1)+'я';if(/[бвгдзклмнпрстфхжшчщц]$/i.test(n))return n+'а';return n}
function updHud(){if(OB.stage!=='home')return;const v=CAM.view!==undefined?CAM.view:M.room;
 const st=M.room!==v?'пусто':M.mode==='sleep'?'спит':M.mode==='yawn'?'засыпает':M.mode==='waking'?'просыпается':(LIFE.L.food<.35?'голодный':LIFE.L.clean<.35?'испачкался':LIFE.L.love<.3?'скучает по ласке':LIFE.W.on?'купается':'всё хорошо');
 {const hn=window.LDR?LDR.herNow():{};const P=S.me.g==='f'?'у него':'у неё';const pts=[hn.time&&hn.tzDiff?P+' '+hn.time:'',hn.wx?(hn.time&&hn.tzDiff?'':P+' ')+hn.wx:'',hn.dist?'между вами '+hn.dist:''].filter(Boolean);$('#herS').textContent='';}
 $('#petN').textContent=S.pet.name||'Малыш';$('#petN').classList.toggle('vote',!!(S.pet.name&&!S.pet.final&&S.pair.linked));{const pn=S.pair.pname||(S.me.g==='f'?'него':'неё');const where=M.room===0?(S.pair.linked?'дома у тебя':'с тобой'):'в гостях у '+(S.pair.pname?pnGen(S.pair.pname):pn);
  const nd2=M.mode==='sleep'?'спит':LIFE.L.food<.35?'хочет есть':LIFE.L.clean<.35?'пора помыть':LIFE.L.love<.3?'хочет ласки':'';$('#roomS').textContent=where+(nd2?' · '+nd2:'')}
 const fi=MECH.streakInfo();const F=$('#fire');$('#fireN').textContent=fi.n;$('#fireT').textContent=fi.risk?''+fi.left:'';F.className='fire t'+fi.tier+(fi.done?' on':'')+(fi.risk?' risk':'');
 const nd=LIFE.need();$('#aFeed').classList.toggle('nd',LIFE.L.food<.35);$('#aWash').classList.toggle('nd',LIFE.L.clean<.35);$('#aSleep').classList.toggle('nd',LIFE.L.energy<.2&&M.mode==='idle');
 $('#sleepT').textContent=M.mode==='sleep'?'Разбудить':M.mode==='yawn'?'Засыпает…':M.mode==='waking'?'Просыпается…':'Уложить';$('#goT').textContent=M.room===1?'Домой':'В гости';
 document.body.classList.toggle('dk',S.sky[v].pal==='night');}
$('#aFeed').onclick=feed;$('#aSleep').onclick=sleep;$('#aWash').onclick=()=>LIFE.startWash();$('#bub').onclick=()=>LIFE.bubTap();$('#fire').onclick=()=>{if(window.US)US.openCare()};$('#aGo').onclick=()=>{goVisit();CAM.view=undefined;};

/* табы */
window.TAB='home';
const GL={
 rugs:{cloud:'<path d="M5 15c-2 0-2-3 0-3 0-2 3-3 4-1 1-2 5-2 6 0 2-1 4 1 3 3 2 0 2 3 0 3H5z"/>',flower:'<path d="M12 6c2 0 2.5 2.5 1.5 3.5 1.5-.8 3.8.2 3 2.2-.4 1.2-2 1.3-3 .8 1 1.2.4 3.5-1.5 3.5s-2.5-2.3-1.5-3.5c-1 .5-2.6.4-3-.8-.8-2 1.5-3 3-2.2C9.5 8.5 10 6 12 6z"/>',round:'<ellipse cx="12" cy="13" rx="8" ry="4.5"/>',pill:'<rect x="3.5" y="9.5" width="17" height="7" rx="3.5"/>',none:'<path d="M6 6l12 12"/>'},
 lamps:{bubble:'<circle cx="12" cy="10" r="5"/><path d="M9 18h6"/>',pill:'<rect x="9" y="3.5" width="6" height="13" rx="3"/><path d="M8 19.5h8"/>',mush:'<path d="M5 11a7 6 0 0 1 14 0z"/><path d="M12 11v8.5"/>',ring:'<circle cx="12" cy="9" r="5"/><path d="M12 14v5.5M9 20h6"/>',none:'<path d="M6 6l12 12"/>'},
 decs:{donut:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3.2"/>',arch:'<path d="M6.5 20V10a5.5 5.5 0 0 1 11 0v10z"/>',cloud:'<path d="M5 14c-1.6 0-1.6-3 .3-3 .2-2.6 3.4-3 4.4-1.2 1-2 4.6-1.8 5.2.5 2-.4 3.6 1 3.1 3.7z"/>',none:'<path d="M6 6l12 12"/>'},
 cl:{puffy:'<path d="M5 16.5h13a3 3 0 0 0 .3-6 4.8 4.8 0 0 0-9.2-1.2A3.7 3.7 0 0 0 5 16.5z"/>',bubbles:'<circle cx="9" cy="14" r="4"/><circle cx="16.5" cy="8.5" r="2.5"/><circle cx="17" cy="16" r="1.4"/>',wisps:'<path d="M4 9h11M7 13h13M4 17h9"/>',none:'<path d="M6 6l12 12"/>'},
 sup:{cloud:'<path d="M4 17h16M6 17a3 3 0 0 1 3-3 4 4 0 0 1 7 .5 2.6 2.6 0 0 1 3 2.5"/>',ring:'<ellipse cx="12" cy="16" rx="8" ry="2.5"/><circle cx="12" cy="9" r="3"/>',none:'<circle cx="12" cy="9" r="3"/><path d="M8 18h8" stroke-dasharray="2 2"/>'},
 pt:{fireflies:'<circle cx="7" cy="8" r="1.3"/><circle cx="16" cy="6" r="1"/><circle cx="12" cy="14" r="1.6"/><circle cx="18" cy="17" r="1"/>',stars:'<path d="M12 4v6M9 7h6M17 13v4M15 15h4M6 15v3M4.5 16.5h3"/>',petals:'<ellipse cx="8" cy="8" rx="2.6" ry="1.4" transform="rotate(-30 8 8)"/><ellipse cx="16" cy="13" rx="2.6" ry="1.4" transform="rotate(25 16 13)"/><ellipse cx="9" cy="17" rx="2" ry="1.1"/>',none:'<path d="M6 6l12 12"/>'},
 heads:{none:'<path d="M6 6l12 12"/>',halo:'<ellipse cx="12" cy="10" rx="7" ry="2.6"/>',bow:'<path d="M12 11l-6-4v8zM12 11l6-4v8z"/>',flower:'<circle cx="12" cy="11" r="2"/><path d="M12 5a2.5 2.5 0 0 1 0 4M12 13a2.5 2.5 0 0 1 0 4M6 11a2.5 2.5 0 0 1 4 0M14 11a2.5 2.5 0 0 1 4 0"/>'}};
const svg=(p,c)=>`<svg viewBox="0 0 24 24" style="width:30px;height:30px;stroke:${c||'#17151C'};fill:none;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;position:relative">${p}</svg>`;
const PIC={auto:'<circle cx="12" cy="12" r="7.5"/><path d="M12 4.5v15M4.5 12h15"/>',clouds:'<path d="M6.5 18.5h11a3.6 3.6 0 0 0 .4-7.2 5.6 5.6 0 0 0-10.8-1.4A4.3 4.3 0 0 0 6.5 18.5z"/>',fog:'<path d="M4 9h16M6 13h12M4 17h16"/>',sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',bud:'<path d="M12 21v-8M12 13c-3 0-4.5-2-4.5-4.5C10 8.5 12 10 12 13zM12 11a3 3.5 0 1 0 0-7 3 3.5 0 0 0 0 7z"/>',crown:'<path d="M4 17l1.5-9 4 4L12 6l2.5 6 4-4L20 17z"/><path d="M4 20h16"/>',star:'<path d="M12 4l2.3 5 5.2.6-3.9 3.5 1.1 5.2L12 15.6 7.3 18.3l1.1-5.2L4.5 9.6l5.2-.6z"/>',bell:'<path d="M7 16V11a5 5 0 0 1 10 0v5l1.5 2h-13z"/><path d="M10.5 20.5a1.8 1.8 0 0 0 3 0"/>',none:'<path d="M6 6l12 12"/>',bow:'<path d="M12 11l-6-4v8zM12 11l6-4v8z"/>',flower:'<circle cx="12" cy="11" r="2"/><path d="M12 5a2.5 2.5 0 0 1 0 4M12 13a2.5 2.5 0 0 1 0 4M6 11a2.5 2.5 0 0 1 4 0M14 11a2.5 2.5 0 0 1 4 0"/>',
 halo:'<ellipse cx="12" cy="10" rx="7" ry="2.6"/>',beanie:'<path d="M5 16a7 7 0 0 1 14 0z"/><path d="M4.5 16h15v3h-15z"/><circle cx="12" cy="6.5" r="1.8"/>',phones:'<path d="M5 15v-3a7 7 0 0 1 14 0v3"/><rect x="3.5" y="13" width="4" height="6.5" rx="1.8"/><rect x="16.5" y="13" width="4" height="6.5" rx="1.8"/>',
 scarf:'<path d="M5 9c4 2.5 10 2.5 14 0v4c-4 2.5-10 2.5-14 0z"/><path d="M14 13.5l1.5 7h3l-1-7.5"/>',bowtie:'<path d="M12 12l-7-4v8zM12 12l7-4v8z"/><circle cx="12" cy="12" r="1.6"/>',
 snow:'<path d="M12 4v16M5 8l14 8M19 8L5 16"/>',rain:'<path d="M8 4l-2 6M14 4l-2 6M11 12l-2 6M17 12l-2 6"/>',petals:'<ellipse cx="8" cy="8" rx="3" ry="1.6" transform="rotate(-30 8 8)"/><ellipse cx="16" cy="14" rx="3" ry="1.6" transform="rotate(25 16 14)"/>',
 sparks:'<path d="M12 4v5M9.5 6.5h5M17 13v4M15 15h4M7 14v5M4.5 16.5h5"/>'};
const SHEETS={
 look:[['mat','Эффект'],['col','Цвет'],['esh','Глаза']],
 room:[['pal','Цвет'],['wx','Погода']]};
let SEG={look:'mat',room:'pal'};let TRY=null;
function moveLens(anim){const b=$(`#nav button[data-t="${window.TAB||'home'}"]`),L=$('#lens');if(!b||!L)return;L.style.transform=`translateX(${b.offsetLeft}px)`;L.style.width=b.offsetWidth+'px';if(anim){L.classList.remove('mv');void L.offsetWidth;L.classList.add('mv')}}
window.addEventListener('resize',()=>moveLens());setTimeout(()=>moveLens(),60);
function tab(t){if(OB.stage!=='home')return;const ch=window.TAB!==t;if(ch)endTry();window.TAB=t;$$('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));moveLens(ch);
 $('#sheet').classList.toggle('on',t==='look'||t==='room');$('#dock').style.opacity=t==='home'?1:0;$('#dock').style.pointerEvents=t==='home'?'':'none';
 $('#us').classList.toggle('on',t==='us');document.body.classList.toggle('tus',t==='us');if(t==='us'&&window.US)US.render();
 if(t==="look"){CAM.zt=1.1;CAM.zat=[0,.3];CAM.zbt=[M.x-CAM.x,M.y]}else{CAM.zt=1;CAM.zat=[0,0];CAM.zbt=[0,0]}
 if(t==='room'){CAM.zat=[0,.12];CAM.view=0;CAM.follow=false;updHud()}else if(CAM.view===0&&M.room!==0){CAM.view=undefined;updHud()}
 if(t==='look'||t==='room')renderSheet();}
$$('#nav button').forEach(b=>b.onclick=()=>tab(b.dataset.t));
/* общий гардероб: вещь куплена кем-то из пары — она у обоих */
const ownKey=(c,k)=>c+':'+k;
function owned(c,k){const p=(LK0(c)||{})[k];return !p||!p.p||!!S.wd.own[ownKey(c,k)]}
function whoGave(c,k){const w=S.wd.own[ownKey(c,k)];return w==='me'?'от тебя':w==='her'?(S.me.g==='f'?'от него':'от неё'):''}
function setLookVal(c,k){if(c==='wx'||c==='cv')S.sky[0][c]=k;else S.look[c]=k}
function getLookVal(c){return c==='wx'||c==='cv'?S.sky[0][c]:S.look[c]}
function endTry(){if(TRY){setLookVal(TRY.c,TRY.prev);TRY=null;save()}$('#buy')&&$('#buy').classList.remove('on')}
function buyTry(){if(!TRY)return;const it=LK0(TRY.c)[TRY.k];if(!MECH.buy(TRY.c,TRY.k,it.p,it.n))return;TRY=null;$('#buy').classList.remove('on');save();renderSheet();CLOUD.lookChanged()}
function miniPet(o){o=o||{};const c0=CR();const hx=c=>'#'+c.map(v=>Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0')).join('');const e={a:hx(c0.a),b:hx(c0.b)};const gc=o.col&&GCOL[o.col]&&GCOL[o.col].a?GCOL[o.col]:(S.look.col!=='auto'&&GCOL[S.look.col]?GCOL[S.look.col]:e);
 const mk=o.mat||S.look.mat;const es=o.esh||S.look.esh;
 const fx={fog:'filter:blur(2px);opacity:.92',clean:'',grain:'filter:url(#gn)',glow:`box-shadow:0 0 18px 4px ${gc.b}aa`,mirage:'box-shadow:-3px 0 0 rgba(80,240,255,.65),3px 0 0 rgba(255,80,220,.6)'}[mk]||'';
 const eyes=es==='dots'?'<i class="ed"></i><i class="ed"></i>':es==='big'?'<i class="eg"><b></b></i><i class="eg"><b></b></i>':es==='visor'?'<i class="ev"><b></b><b></b></i>':es==='star'?'<i class="es">✦</i><i class="es">✦</i>':'<i class="eb"></i><i class="eb"></i>';
 return `<span class="mp"><span class="mpb" style="background:radial-gradient(120% 100% at 28% 22%,${gc.a},${gc.b} 78%);${fx}"></span><span class="ey">${eyes}</span></span>`}
function renderSheet(){const t=window.TAB;const segs=SHEETS[t];if(!segs)return;
 $('#seg').innerHTML=segs.map(s=>`<button data-s="${s[0]}" class="${SEG[t]===s[0]?'on':''}">${s[1]}</button>`).join('')+`<button class="walB" id="walB">${MECH.info().spT} ✦</button>`;
 $$('#seg button[data-s]').forEach(b=>b.onclick=()=>{endTry();SEG[t]=b.dataset.s;renderSheet()});$('#walB').onclick=()=>US.openCare();
 const s=SEG[t];let items=[];const sp=MECH.info().sp;
 const tag=(c,k,p)=>owned(c,k)?(whoGave(c,k)?`<em class="gv">${whoGave(c,k)}</em>`:''):`<em class="pr">${p} ✦</em>`;
 const pick=(c,k)=>()=>{const it=LK0(c)[k];if(owned(c,k)){endTry();setLookVal(c,k);M.v0-=.25;M.exprT=1;setTimeout(()=>M.exprT=0,600)}
  else{const prev=TRY?TRY.prev:getLookVal(c);TRY={c,k,prev};setLookVal(c,k);M.v0-=.25;const b=$('#buy');b.innerHTML=`<span>Примерка · <b>${it.n}</b></span><button id="bOk" class="${sp<it.p?'no':''}">Подарить малышу · ${it.p} ✦</button><button id="bNo"></button>`;b.classList.add('on');
   $('#bOk').onclick=buyTry;$('#bNo').onclick=()=>{endTry();renderSheet()}}};
 if(t==='look'){
  if(s==='mat')items=Object.entries(MATS).map(([k,p])=>({n:p.n,on:S.look.mat===k,h:miniPet({mat:k})+tag('mat',k,p.p),f:pick('mat',k)}));
  if(s==='col')items=Object.entries(GCOL).map(([k,p])=>({n:p.n,on:S.look.col===k,h:miniPet({col:k})+tag('col',k,p.p),f:pick('col',k)}));
  if(s==='esh')items=Object.entries(EYES).map(([k,p])=>({n:p.n,on:S.look.esh===k,h:miniPet({esh:k}),f:pick('esh',k)}));
  if(s==='head')items=Object.entries(HEAD).map(([k,p])=>({n:p.n,on:S.look.head===k,h:svg(PIC[k],'#fff')+tag('head',k,p.p),f:pick('head',k)}));
  if(s==='neck')items=Object.entries(NECK).map(([k,p])=>({n:p.n,on:S.look.neck===k,h:svg(PIC[k],'#fff')+tag('neck',k,p.p),f:pick('neck',k)}));
 }else{
  if(s==='pal')items=Object.entries(SKYP).map(([k,p])=>{const tg=k==='auto'?(()=>{const o=S.sky[0].pal;S.sky[0].pal='auto';const r=skyTarget(0);S.sky[0].pal=o;return r})():null;const a=tg?css(tg.a):p.a,b=tg?css(tg.b):p.b;return({n:p.n,on:S.sky[0].pal===k,h:`<span class="bl" style="inset:0;border-radius:inherit;filter:none;background:linear-gradient(160deg,${a},${b})"></span>`+(k==='auto'?miniPet():''),f:()=>{endTry();S.sky[0].pal=k}})});
  if(s==='cv'){const pp=SKYP[S.sky[0].pal]||SKYP.blue;const art={blobs:`<i style="left:8%;top:10%;width:55%;height:55%;border-radius:50%;background:rgba(255,255,255,.45);filter:blur(2px)"></i><i style="right:-10%;bottom:-10%;width:65%;height:65%;border-radius:50%;background:rgba(0,0,30,.15);filter:blur(2px)"></i>`,waves:`<i style="left:-10%;right:-10%;bottom:-20%;height:55%;border-radius:45%;background:rgba(255,255,255,.35)"></i><i style="left:-20%;right:0;bottom:-38%;height:55%;border-radius:45%;background:rgba(0,0,30,.12)"></i>`,rings:`<i style="inset:22%;border-radius:50%;border:2px solid rgba(255,255,255,.4)"></i><i style="inset:6%;border-radius:50%;border:2px solid rgba(255,255,255,.25)"></i>`,arch:`<i style="left:26%;right:26%;top:16%;bottom:-2%;border-radius:999px 999px 0 0;background:rgba(255,255,255,.45)"></i>`,dots:`<i style="inset:0;background:radial-gradient(rgba(255,255,255,.5) 18%,transparent 22%) 0 0/14px 14px"></i>`,none:''};
   items=Object.entries(CANV).map(([k,p])=>({n:p.n,on:S.sky[0].cv===k,h:`<span class="bl cvp" style="inset:0;border-radius:inherit;filter:none;background:linear-gradient(160deg,${pp.a},${pp.b})">${art[k]}</span>`+tag('cv',k,p.p),f:pick('cv',k)}))}
  if(s==='wx')items=Object.entries(WX).map(([k,p])=>({n:k==='auto'&&WXR[0].temp!=null?`${p.n} · ${Math.round(WXR[0].temp)}°`:p.n,on:S.sky[0].wx===k,h:svg(PIC[k]||PIC.none,'#fff')+tag('wx',k,p.p),f:pick('wx',k)}));
 }
 const hint='';
  const tl=$('#tiles');if(!tl.dataset.sw){tl.dataset.sw=1;
  tl.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){tl.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
  let dr=null;tl.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')dr={x:e.clientX,s:tl.scrollLeft,m:false}});
  addEventListener('pointermove',e=>{if(dr){const d=e.clientX-dr.x;if(Math.abs(d)>4)dr.m=true;tl.scrollLeft=dr.s-d}});
  addEventListener('pointerup',()=>{if(dr&&dr.m){const stop=ev=>{ev.stopPropagation();ev.preventDefault()};tl.addEventListener('click',stop,{capture:true,once:true});setTimeout(()=>tl.removeEventListener('click',stop,true),50)}dr=null})}
 $('#tiles').innerHTML=items.map((it,i)=>`<button class="tile ${it.on?'on':''}" data-i="${i}"><span class="sw">${it.h}</span>${it.n}</button>`).join('');
 $$('#tiles .tile').forEach(b=>b.onclick=()=>{items[+b.dataset.i].f();save();renderSheet();updHud();if(!TRY)CLOUD.lookChanged()});}

/* ---------- касания по сцене ---------- */
let PT=null;
cv.addEventListener('pointerdown',e=>{const [wx,wy]=toW(e.clientX,e.clientY);
 if(OB.stage==='egg'&&!EGG.done){const q=[(wx-EGG.x)/EGG.r,(wy-EGG.y)/EGG.r];if(Math.hypot(q[0],q[1]*.8)<1.25){EGG.hold=true;EGG.palm=[q[0],q[1],EGG.palm[2]];cv.setPointerCapture(e.pointerId)}return}
 if(OB.stage!=='home')return;
 const onC=Math.hypot(wx-M.x,wy-M.y)<M.R*1.25;
 PT={x:e.clientX,y:e.clientY,t:NOW,onC,moved:false,hug:false,id:e.pointerId};cv.setPointerCapture(e.pointerId);
 if(onC&&!LIFE.W.on)PT.lp=setTimeout(()=>{if(PT&&!PT.moved){PT.hug=true;hug()}},520);});
cv.addEventListener('pointermove',e=>{const [wx,wy]=toW(e.clientX,e.clientY);
 if(OB.stage==='egg'&&EGG.hold){EGG.palm[0]=(wx-EGG.x)/EGG.r;EGG.palm[1]=(wy-EGG.y)/EGG.r;return}
 if(!PT)return;const dx=e.clientX-PT.x,dy=e.clientY-PT.y;
 if(!PT.moved&&Math.hypot(dx,dy)>10){PT.moved=true;clearTimeout(PT.lp);PT.lw=[wx,wy];if(PT.onC&&M.mode==='idle'&&!M.act&&window.TAB!=='room')PT.pet=true}
 if(PT.pet){const r=Math.hypot(wx-M.x,wy-M.y)/M.R;const dd=Math.hypot(wx-PT.lw[0],wy-PT.lw[1])/M.R;PT.lw=[wx,wy];
  if(LIFE.W.on){if(r<1.15)LIFE.rub((wx-M.x)/M.R,(wy-M.y)/M.R,dd)}
  else if(r<1.15){LIFE.pet(dd,wx,wy);M.lookT=[cl((wx-M.x)/M.R,-1,1)*.5,cl((wy-M.y)/M.R,-1,1)*.5]}
  else if(r>1.7){PT.pet=false;LIFE.petEnd();M.follow=true;M.moment=null;M.formOv=M.blurOv=null}}
 if(M.follow){M.fx=wx;M.fy=wy;M.lookT=[cl((wx-M.x)*6,-1,1),cl((wy-M.y)*6,-1,1)]}});
const endPT=e=>{if(OB.stage==='egg'){EGG.hold=false;return}if(!PT)return;clearTimeout(PT.lp);const [wx,wy]=toW(e.clientX,e.clientY);const dx=e.clientX-PT.x;
 if(PT.pet){LIFE.petEnd();LIFE.rubEnd()}
 if(M.follow){M.follow=false;M.v0-=.2}
 else if(!PT.moved&&!PT.hug){if(PT.onC)poke(wx,wy);else lookAtW(wx,wy)}
 else if(PT.moved&&!PT.onC&&Math.abs(dx)>50&&window.TAB!=='look'){const cur=CAM.view!==undefined?CAM.view:M.room;const nv=cl(cur+(dx<0?1:-1),0,1);CAM.view=nv===M.room?undefined:nv;updHud();if(window.TAB==='room')renderSheet()}
 PT=null};
cv.addEventListener('pointerup',endPT);cv.addEventListener('pointercancel',endPT);

window.uiTick=dt=>{if(OB.stage==='home'&&(window.__f=(window.__f||0)+1)%30===0)updHud()};

/* тост живёт поверх всего — иначе на экранах входа ошибки не видно */
document.body.appendChild($('#toast'));
/* ---------- старт ---------- */
if(S.stage!=='home'&&S.stage!=='boot'&&!(S.me&&S.me.name))S.stage='boot';
if(S.stage==='home'&&S.ans&&S.ans.el){OB.stage='home';SC.ob=SC.obT=0;M.form=1;M.R=M.Rt=.27;M.eyeA=1;M.blur=0;LK.appW=1;LK.coreA=.55;stepLook(0,true);M.x=M.rx=M.tx=0;M.y=M.ry=M.ty=homeY();if(S.sleep){M.mode='sleep'}SKY.d=skyGoal();$('#boot').style.opacity=0;onStage('home');}
else{S.stage='boot';OB.stage='boot';OB.t0=0;}
/* обновлённые правила: один раз, тем, кто зарегистрировался раньше */
function termsCheck(){if((S.terms||0)>=3||!CLOUD.on||!CLOUD.me()||OB.stage!=='home'||!window.US)return;
 US.sheet(`<div class="h2">Обновили правила</div><a class="btn ghost" href="legal.html" target="_blank">Читать правила</a><button class="btn dark" id="trOk">Принимаю</button>`);
 $('#trOk').onclick=()=>{S.terms=3;save();US.close()}}
setTimeout(termsCheck,4000);
{let m='';try{m=sessionStorage.getItem('sofluv-msg')||'';sessionStorage.removeItem('sofluv-msg')}catch(e){}if(m)setTimeout(()=>toast(m),1800)}
CLOUD.boot().then(ok=>{if(!CLOUD.on)return;if(!ok&&OB.stage==='home'){setStage('hello')}chkHello();if(ok&&OB.stage==='home'){const st=nextStage();if(st!=='home'){setStage(st);return}updHud()}if(ok&&OB.stage!=='home'&&OB.stage!=='boot'){const st=nextStage();if(st!==OB.stage&&st!=='hello')setStage(st)}});

/* ---------- полный сброс без перезагрузки страницы (в просмотрщике перезагрузка и confirm() могут быть заблокированы) ---------- */
function hardReset(){
 try{localStorage.removeItem(KEY);localStorage.removeItem('sofluv4-us')}catch(e){}
 if(CLOUD.on)CLOUD.signOut();
 const fresh=JSON.parse(JSON.stringify(DEF));fresh.pair.code='LUV·'+String(1000+Math.floor(Math.random()*9000));
 for(const k of Object.keys(S))delete S[k];Object.assign(S,fresh);
 if(window.US&&US.reset)US.reset();
 Object.assign(EGG,{a:0,at:0,w:0,wh:0,h:0,liq:1,done:false,hold:false,herOn:false,burst:0,smile:0,palm:[0,0,0],palm2:[0,0,0]});
 Object.assign(M,{mode:'idle',act:null,moment:null,follow:false,room:0,form:0,formT:0,eyeA:0,eyeAT:0,R:.15,Rt:.15,x:0,y:.05,rx:0,ry:.05,tx:0,ty:.05,vx:0,vy:0,blush:0,blushT:0,expr:0,exprT:0,sleepZ:0});
 M.drops.forEach(d=>{d.lock=0;d.r=0});ORB.forEach(o=>{o.at=0;o.a=0;o.el=null;o.fly=0});
 CAM.view=undefined;CAM.x=0;CAM.zt=1;CAM.zat=[0,0];CAM.zbt=[0,0];LK.appW=0;LK.coreA=0;OBT=null;
 tab('home');$('#us').classList.remove('on');document.body.classList.remove('tus','dk');
 $('#inName').value='';$('#inEmail').value='';$('#inPet').value='';$('#words').innerHTML='';
 ['#eggPanel','#eggNote'].forEach(s=>$(s).classList.remove('hide'));chkHello();chkName();
 SC.obT=1;SC.ob=1;$('#boot').style.opacity=1;S.stage='boot';OB.stage='boot';OB.t0=NOW;onStage('boot');
}
window.__reset=hardReset;

/* =====================================================================
   SofLuv · имя малыша на двоих + кинетическая подпись над ним.
   Имя: каждый предлагает своё. Совпало — готово. Разное — оба выбирают из двух.
   Опять разное — малыш выбирает сам (одинаково на обоих телефонах). Решает сервер, тут — отражение.
   ===================================================================== */
const NAME=(()=>{
const P=()=>S.pet||(S.pet={});
const pn=()=>S.pair.pname||(S.me.g==='f'?'Он':'Она');
const ensure=()=>{const p=P();p.prop=p.prop||{};p.vote=p.vote||{};return p};
function state(){const p=ensure();if(p.final)return'final';if(!p.prop.me)return p.prop.her?'herFirst':'none';
 if(!S.pair.linked||!p.prop.her)return'wait';if(p.prop.me.toLowerCase()===p.prop.her.toLowerCase())return'final';return p.vote.me?'voted':'choose'}
function finalized(){const p=P();if(!p.final||p.ann===p.name)return;p.ann=p.name;save();
 if(OB.stage!=='home')return;
 M.exprT=1;M.blushT=1;M.v0-=.4;setTimeout(()=>{M.exprT=0;M.blushT=0},1400);
 toast(p.by==='pet'?`Не сошлись — я выбрал сам: «${p.name}»`:`Меня зовут ${p.name}`,css(LK.b));updHud();if(window.TAB==='us')US.render()}
/* локально (демо): та же логика, что на сервере */
const pick2=(a,b)=>{let h=0;for(const ch of (S.pair.code||'')+a+b)h=(h*31+ch.charCodeAt(0))|0;return (h&1)?(a<b?a:b):(a<b?b:a)};
function localProp(n){const p=ensure();if(p.final){p.final=false;p.vote={};p.by=null;p.prop={}}p.prop.me=n;p.vote={};if(!p.name)p.name=n;
 if(p.prop.her&&p.prop.her.toLowerCase()===n.toLowerCase()){p.name=p.prop.her;p.final=true}save()}
function localVote(n){const p=ensure();p.vote.me=n;if(n===p.prop.her){p.name=n;p.final=true}
 else if(p.vote.her){p.name=pick2(p.prop.me,p.prop.her);p.final=true;p.by='pet'}save()}
async function propose(n){n=(n||'').trim().slice(0,14);if(!n)return;const p=ensure();if(!p.born)p.born=Date.now();
 if(CLOUD.ready()){await CLOUD.namePet('prop',n)}else{localProp(n);demoHer()}
 finalized();if(window.TAB==='us')US.render()}
async function vote(n){const p=ensure();if(CLOUD.ready()){await CLOUD.namePet('vote',n)}else{localVote(n);demoHerVote()}finalized();if(window.TAB==='us')US.render()}
/* демо: половинка отвечает сама, чтобы было видно, как это работает вдвоём */
const NM={water:['Бульк','Мими','Лу'],fire:['Искра','Уголёк','Сола'],air:['Пух','Фью','Ним'],earth:['Тофу','Гуми','Боб']};
function demoHer(){if(CLOUD.on||!S.pair.linked)return;const p=ensure();if(p.prop.her||p.final)return;
 setTimeout(()=>{const q=ensure();if(q.prop.her||q.final)return;const pool=NM[(S.pair.ans&&S.pair.ans.el)||'air'].filter(x=>x!==q.prop.me);q.prop.her=pool[Math.floor(Math.random()*pool.length)];save();
  if(OB.stage==='home'){toast(`${pn()} предлагает имя «${q.prop.her}»`,'#B89BFF');setTimeout(()=>{if(state()==='choose'&&!(window.TOUR&&TOUR.active()))openChoose()},1600)}if(window.TAB==='us')US.render()},4200)}
function demoHerVote(){if(CLOUD.on)return;const p=ensure();if(p.final||p.vote.her)return;
 setTimeout(()=>{const q=ensure();if(q.final)return;if(Math.random()<.5){q.vote.her=q.prop.me;q.name=q.prop.me;q.final=true}else{q.vote.her=q.prop.her;if(q.vote.me){q.name=pick2(q.prop.me,q.prop.her);q.final=true;q.by='pet'}}save();finalized();if(window.TAB==='us')US.render()},2600)}
/* шит выбора: два имени, одно нажатие */
function openChoose(){const p=ensure();if(state()!=='choose'&&state()!=='voted')return;const me=p.prop.me,her=p.prop.her;
 US.sheet(`<div class="kk">имя малыша</div><div class="h2" style="margin-top:6px">Как меня зовут?</div>
  <div class="nmc"><button data-n="${esc(me)}" class="${p.vote.me===me?'on':''}"><small>ты</small><b>${esc(me)}</b></button><button data-n="${esc(her)}" class="${p.vote.me===her?'on':''}"><small>${esc(pn())}</small><b>${esc(her)}</b></button></div>
  <div class="c" style="margin-top:10px;text-align:center">${p.vote.me?`Ждём, что выберет ${esc(pn())}`:'Выберете разное — решу сам'}</div>`);
 $$('#uSheet .nmc button').forEach(b=>b.onclick=()=>{vote(b.dataset.n);US.close()})}
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* после обучения: если ждём выбора — спросить один раз за вход */
let asked=0;function maybeAsk(){if(asked||OB.stage!=='home'||(window.TOUR&&TOUR.active()))return;if(state()==='choose'){asked=1;setTimeout(openChoose,700)}}
return{state,propose,vote,openChoose,finalized,maybeAsk,demoHer};})();
window.NAME=NAME;

/* ---------- над малышом: что сейчас у половинки — и куда нажать ----------
   «Даня сегодня устал», «Алина ответила на вопрос дня», «до встречи 12 дней».
   Нажал — открывается то самое место в «Мы». На экране имени — черты самого малыша. */
const KIN=(()=>{
const el=document.createElement('button');el.id='kin';el.type='button';document.body.appendChild(el);
let i=-1,t=0,vis=false,cur=null,list=[];
const he=()=>S.pair.pg?S.pair.pg==='m':S.me.g==='f';
const MW={great:()=>'в отличном настроении',ok:()=>'сегодня в норме',tired:()=>he()?'сегодня устал':'сегодня устала',sad:()=>'сегодня грустит',anx:()=>'сегодня тревожится'};
const toUs=()=>US.openHerNow();
function statuses(){const L=[];const pn=S.pair.pname||(he()?'Он':'Она');
 if(!S.pair.linked){L.push({t:he()?'позови его — я стану общим':'позови её — я стану общим',go:()=>{tab('us');US.openInvite()}});return L}
 const mt=LDR.moodToday();if(mt.her&&MW[mt.her])L.push({t:`${pn} ${MW[mt.her]()}`,go:toUs});
 const hc=window.CYC&&CYC.her();if(hc&&(hc.ph==='period'||hc.ph==='pms'))L.push({t:`${pn}: ${CYC.PH[hc.ph].n.toLowerCase()} — будь рядом`,go:toUs});
 const q=LDR.q2Today();if(q.her&&!q.me)L.push({t:`${pn} ${he()?'ответил':'ответила'} на вопрос дня`,go:()=>US.openQ2()});
 if(!mt.me)L.push({t:'как ты сегодня?',go:()=>US.openMood()});
 const fi=MECH.streakInfo();if(fi.her&&!fi.me)L.push({t:`${pn} уже ${he()?'заходил':'заходила'} ко мне сегодня`,go:null});
 const hn=LDR.herNow();if(hn.wx)L.push({t:`там, где ${pn}, — ${hn.wx}`,go:toUs});
 if(hn.time&&hn.tzDiff)L.push({t:`у ${he()?'него':'неё'} уже ${hn.time}`,go:toUs});
 const md=LDR.meetDays();if(md!=null)L.push({go:null,t:md===0?'сегодня вы увидитесь':`до встречи ${md} ${md%10===1&&md%100!==11?'день':md%10>=2&&md%10<=4&&(md%100<10||md%100>=20)?'дня':'дней'}`,go:toUs});
 if(hn.dist)L.push({t:`между вами ${hn.dist}`,go:()=>US.openMap()});
 return L}
function phrase(w){return w.split(' ').map((wd,k)=>`<span style="--d:${(k*.07).toFixed(2)}s">${wd}</span>`).join(' ')}
function show(item,trait){cur=item;el.classList.remove('in');void el.offsetWidth;el.innerHTML=phrase(item.t)+(item.go?`<i>${ic('chevron-right','sm')}</i>`:'');el.classList.toggle('tap',!!item.go);el.classList.add('in')}
function next(){if(OB.stage==='name'){const w=CR().words;i=(i+1)%w.length;show({t:w[i]},1);return}
 list=statuses();if(!list.length){el.classList.remove('on');vis=false;return}i=(i+1)%list.length;show(list[i])}
el.onclick=e=>{e.stopPropagation();if(cur&&cur.go){el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),300);cur.go()}};
function tick(dt){const home=OB.stage==='home'&&window.TAB==='home'&&M.mode!=='sleep'&&!M.act&&!(window.LIFE&&LIFE.W.on)&&(CAM.view===undefined||CAM.view===M.room)&&!$('#bub').classList.contains('on')&&!(window.TOUR&&TOUR.active())&&!document.querySelector('#uSheet.on')&&!document.body.classList.contains('rec');
 const on=(home||(OB.stage==='name'&&M.form>.9))&&!!(S.ans&&S.ans.el);
 if(on!==vis){vis=on;el.classList.toggle('on',on);if(on){t=0;next()}}
 if(!vis)return;t+=dt;if(t>(OB.stage==='name'?4.6:6.5)){t=0;next()}
 const s=toScr(M.x,M.y+M.R*1.42);el.style.transform=`translate(${s[0].toFixed(1)}px,${(s[1]-6).toFixed(1)}px) translate(-50%,-100%)`}
return{tick,reset:()=>{i=-1},refresh:()=>{t=99}};})();
{const _ut=window.uiTick;window.uiTick=dt=>{if(_ut)_ut(dt);KIN.tick(dt)}}

/* ---------- фото и голос прямо с главного: справа, под большим пальцем ---------- */
const SIDE=(()=>{
const d=document.createElement('div');d.id='side';d.innerHTML=`<button id="hPh" aria-label="Фото">${ic('camera')}</button><button id="hMic" aria-label="Голосовое">${ic('mic')}<b class="rr"></b></button><span id="hHint">держи и говори</span>`;
$('#app').appendChild(d);const ph=d.querySelector('#hPh'),mic=d.querySelector('#hMic'),hint=d.querySelector('#hHint');
const need=()=>{if(S.pair.linked)return true;toast('Сначала позови половинку — тогда малыш будет относить');tab('us');setTimeout(()=>US.openInvite(),300);return false};
ph.onclick=()=>{if(!need())return;US.pickPhoto()};
let t0=0,hintT=0,armed=false;
/* отпустил палец раньше, чем включился микрофон (первый запрос доступа) — сразу гасим, чтобы микрофон не остался включённым */
const down=async e=>{e.preventDefault();if(!need())return;t0=Date.now();armed=true;MEDIA.unlock();try{await MEDIA.recStart();if(!armed){MEDIA.recCancel();return}mic.classList.add('rec');document.body.classList.add('rec');M.lookT=[.9,-.5];M.exprT=3;M.v0-=.2}catch(err){toast(err.message||'Нет доступа к микрофону')}};
const up=async()=>{armed=false;if(!MEDIA.recording()){const lr=MEDIA.recStop.last;MEDIA.recStop.last=null;if(lr){sendV(lr);return}if(t0&&Date.now()-t0<350){hint.classList.add('on');clearTimeout(hintT);hintT=setTimeout(()=>hint.classList.remove('on'),1800)}t0=0;return}
 mic.classList.remove('rec');document.body.classList.remove('rec');M.exprT=0;const r=await MEDIA.recStop();t0=0;sendV(r)};
const sendV=async r=>{mic.classList.remove('rec');document.body.classList.remove('rec');
 if(!r||r.dur<.7){hint.classList.add('on');clearTimeout(hintT);hintT=setTimeout(()=>hint.classList.remove('on'),1800);return}
 try{await MEDIA.send('voice',{mime:r.mime,dur:r.dur},r.blob);M.exprT=1;setTimeout(()=>M.exprT=0,900);toast(`${S.pet.name||'Малыш'} понёс голосовое`,'#B89BFF');setTimeout(()=>{if(M.room===0&&M.mode==='idle')goVisit()},500)}catch(err){toast('Не отправилось — проверь интернет');CLOUD.reportErr('voice',err)}};
mic.onpointerdown=down;mic.onpointerup=up;mic.onpointercancel=up;mic.oncontextmenu=e=>e.preventDefault();
function tick(){const on=OB.stage==='home'&&window.TAB==='home'&&!(window.TOUR&&TOUR.active())&&M.mode!=='sleep'&&(CAM.view===undefined||CAM.view===M.room||M.room===0);d.classList.toggle('on',on)}
return{tick};})();
{const _ut=window.uiTick;window.uiTick=dt=>{if(_ut)_ut(dt);SIDE.tick()}}

/* =====================================================================
   SofLuv · погода. Отдельный лёгкий слой поверх неба (2D-холст), а не в шейдере:
   так красивее (глубина, ветер, всплески, молнии) и в разы дешевле для телефона.
   Небо в шейдере только чуть подкрашивается: в дождь холоднее, в солнце теплее.
   Каждая половина неба — своя погода: у тебя твоя, у неё её.
   ===================================================================== */
const WXL=(()=>{
const cv=document.createElement('canvas');cv.id='wx';cv.setAttribute('aria-hidden','true');
const gl0=document.getElementById('gl');gl0.parentNode.insertBefore(cv,gl0.nextSibling);
const x=cv.getContext('2d');let PW=0,PH=0,R=1;
function size(){R=Math.min(window.devicePixelRatio||1,1.5);PW=innerWidth;PH=innerHeight;cv.width=Math.round(PW*R);cv.height=Math.round(PH*R);x.setTransform(R,0,0,R,0,0)}
addEventListener('resize',size);size();
const rnd=(a,b)=>a+Math.random()*(b-a);
/* спрайты: рисуем один раз, потом только копируем — это быстро */
function spr(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c}
const radial=(cx,stops)=>spr(64,64,(g,w)=>{const r=g.createRadialGradient(32,32,0,32,32,32);stops.forEach(([o,c])=>r.addColorStop(o,c));g.fillStyle=r;g.fillRect(0,0,w,w)});
const SP={
 flake:radial(0,[[0,'rgba(255,255,255,1)'],[.35,'rgba(255,255,255,.95)'],[.6,'rgba(255,255,255,.35)'],[1,'rgba(255,255,255,0)']]),
 bokeh:radial(0,[[0,'rgba(255,255,255,.55)'],[.55,'rgba(255,255,255,.28)'],[1,'rgba(255,255,255,0)']]),
 gold:radial(0,[[0,'rgba(255,246,220,1)'],[.3,'rgba(255,214,150,.7)'],[1,'rgba(255,190,120,0)']]),
 pink:radial(0,[[0,'rgba(255,255,255,1)'],[.3,'rgba(255,200,230,.75)'],[1,'rgba(255,150,210,0)']]),
 cloud:spr(512,256,(g)=>{const puffs=[[150,150,95],[250,120,120],[355,148,92],[205,170,80],[300,175,85],[110,180,60],[410,182,58]];
  puffs.forEach(([cx,cy,r])=>{const q=g.createRadialGradient(cx,cy,0,cx,cy,r);q.addColorStop(0,'rgba(255,255,255,.75)');q.addColorStop(.6,'rgba(255,255,255,.4)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.beginPath();g.arc(cx,cy,r,0,7);g.fill()})}),
 fog:spr(512,128,(g)=>{g.save();g.scale(1,.25);const q=g.createRadialGradient(256,256,0,256,256,256);q.addColorStop(0,'rgba(248,249,255,.85)');q.addColorStop(.6,'rgba(248,249,255,.35)');q.addColorStop(1,'rgba(248,249,255,0)');g.fillStyle=q;g.fillRect(0,0,512,512);g.restore()})};
/* частицы одной половины неба */
function make(t,HW){const P=[];const n={1:150,2:170,7:230,3:40,4:70,5:8,6:6,8:50}[t]||0;
 for(let i=0;i<n;i++){const z=Math.pow(Math.random(),1.25);
  P.push({x:rnd(-HW/2,HW/2),y:rnd(-.1,1.05)*PH,z,ph:rnd(0,6.28),s:rnd(.7,1.3),r:rnd(0,6.28),k:Math.random()})}
 if(t===5)P.forEach((p,i)=>{p.y=rnd(.04,.42)*PH;p.z=i%2?.3:.8});
 if(t===6)P.forEach((p,i)=>{p.y=rnd(.55,.98)*PH;p.z=Math.random()});
 return P}
const H=[0,1].map(()=>({t:-1,a:0,P:[],spl:[],flash:0,next:0}));
let wind=0,T=0,on=false;
function visible(){return OB.stage==='home'&&window.TAB!=='us'&&SC.ob<.3}
function step(dt){const vis=visible();if(!vis){if(on){x.clearRect(0,0,PW,PH);on=false}return}on=true;
 T+=dt;wind=Math.sin(T*.13)*16+Math.sin(T*.41+1)*7;
 x.clearRect(0,0,PW,PH);
 const day=SKY.d;const HW=PW*D/(2*ASP)+60;const gy=toScr(0,FY)[1];
 for(let i=0;i<2;i++){const h=H[i];let t=wxT(i);if(t===8&&day<.5)t=0;
  const cx=toScr(i*D,0)[0];if(cx<-HW||cx>PW+HW){h.a=t===h.t?h.a:0;continue}
  if(t!==h.t){h.a=Math.max(0,h.a-dt*1.6);if(h.a<=0){h.t=t;h.P=make(t,HW);h.spl=[];h.a=0}}else h.a=Math.min(1,h.a+dt*.8);
  if(!h.P.length||h.a<.01)continue;
  draw(h,h.t,dt,cx,HW,gy,day)}}
function edge(px,cx,HW){const d=Math.abs(px-cx)/(HW/2);return d<.78?1:Math.max(0,1-(d-.78)/.22)}
function draw(h,t,dt,cx,HW,gy,day){const A=h.a;const nightK=.55+.45*day;
 if(t===1){ // снег: три глубины, ближние — большие и размытые, как в объективе
  for(const p of h.P){const sp=14+p.z*58;p.y+=sp*dt*p.s;p.x+=(wind*(.3+p.z)+Math.sin(T*.7*p.s+p.ph)*(5+p.z*16))*dt;
   if(p.y>PH+20){p.y=-20;p.x=rnd(-HW/2,HW/2)}if(p.x>HW/2)p.x-=HW;if(p.x<-HW/2)p.x+=HW;
   const px=cx+p.x,e=edge(px,cx,HW);if(px<-40||px>PW+40||e<=0)continue;
   const big=p.z>.8;const sz=big?22+p.z*26:4+p.z*11;x.globalAlpha=A*e*(big?.4:.75+.25*(1-p.z))*nightK;
   x.drawImage(big?SP.bokeh:SP.flake,px-sz/2,p.y-sz/2,sz,sz)}}
 else if(t===2||t===7){ // дождь: тонкие косые штрихи, всплески у земли; гроза — гуще и с молнией
  const ang=.16+wind*.004;const dx=Math.sin(ang),dy=Math.cos(ang);x.lineCap='round';
  for(const p of h.P){const sp=520+p.z*620;p.y+=sp*dt*dy;p.x+=sp*dt*dx;
   const floor=gy-4+p.k*(PH-gy)*.6;
   if(p.y>floor){if(p.z>.45&&h.spl.length<40)h.spl.push({x:p.x,y:floor,t:0,s:.6+p.z});p.y=rnd(-120,-10);p.x=rnd(-HW/2,HW/2)}
   if(p.x>HW/2)p.x-=HW;
   const px=cx+p.x,e=edge(px,cx,HW);if(px<-30||px>PW+30||e<=0)continue;
   const len=9+p.z*26;x.globalAlpha=A*e*(.24+p.z*.42)*nightK;x.lineWidth=.7+p.z*1.2;x.strokeStyle=t===7?'#E4E9FF':'#F2F6FF';
   x.beginPath();x.moveTo(px,p.y);x.lineTo(px-dx*len,p.y-dy*len);x.stroke()}
  x.lineWidth=1;for(let k=h.spl.length-1;k>=0;k--){const s=h.spl[k];s.t+=dt;if(s.t>.35){h.spl.splice(k,1);continue}
   const u=s.t/.35,px=cx+s.x;x.globalAlpha=A*(1-u)*.45*nightK;x.strokeStyle='#FFFFFF';x.beginPath();x.ellipse(px,s.y,2+u*9*s.s,.6+u*2.2*s.s,0,0,7);x.stroke()}
  if(t===7){if(T>h.next){h.flash=1;h.next=T+rnd(5,11)}if(h.flash>0){h.flash=Math.max(0,h.flash-dt*2.6);const f=h.flash;const fl=f>.75?1:f>.55?.25:f>.4?.8:f;
   x.globalAlpha=A*fl*.32;x.fillStyle='#FFFFFF';x.fillRect(Math.max(0,cx-HW/2),0,HW,PH)}}}
 else if(t===3){ // лепестки: кружатся и переворачиваются
  for(const p of h.P){p.y+=(22+p.z*40)*dt*p.s;p.x+=(wind*.8+Math.sin(T*.9+p.ph)*24)*dt;p.r+=dt*(1+p.k);
   if(p.y>PH+20){p.y=-20;p.x=rnd(-HW/2,HW/2)}if(p.x>HW/2)p.x-=HW;if(p.x<-HW/2)p.x+=HW;
   const px=cx+p.x,e=edge(px,cx,HW);if(px<-30||px>PW+30||e<=0)continue;const w=5+p.z*9;
   x.save();x.translate(px,p.y);x.rotate(p.r);x.scale(1,.35+.65*Math.abs(Math.cos(p.r*1.7)));x.globalAlpha=A*e*(.45+p.z*.4);
   const g=x.createLinearGradient(-w,0,w,0);g.addColorStop(0,'#FFC6DA');g.addColorStop(1,'#FFEFF5');x.fillStyle=g;
   x.beginPath();x.ellipse(0,0,w,w*.55,0,0,7);x.fill();x.restore()}}
 else if(t===4){ // искры: поднимаются и мерцают
  for(const p of h.P){p.y-=(10+p.z*22)*dt;p.x+=Math.sin(T*.6+p.ph)*10*dt;if(p.y<-10){p.y=PH+10;p.x=rnd(-HW/2,HW/2)}
   const px=cx+p.x,e=edge(px,cx,HW);if(e<=0)continue;const tw=.5+.5*Math.sin(T*(2+p.k*3)+p.ph);const sz=4+p.z*12;
   x.globalAlpha=A*e*tw*(.35+p.z*.5);x.drawImage(p.k>.5?SP.gold:SP.pink,px-sz/2,p.y-sz/2,sz,sz)}}
 else if(t===5){ // облака: большие мягкие формы плывут в верхней части
  for(const p of h.P){p.x+=(5+p.z*9+wind*.15)*dt;if(p.x>HW/2+260)p.x=-HW/2-260;
   const w=(260+p.z*240)*p.s,hh=w*.5,px=cx+p.x;const e=edge(px,cx,HW);if(px+w/2<0||px-w/2>PW)continue;
   x.globalAlpha=A*e*(.38+p.z*.4)*(.6+.4*day);x.drawImage(SP.cloud,px-w/2,p.y-hh/2,w,hh)}}
 else if(t===6){ // туман: длинные полосы у земли
  for(const p of h.P){p.x+=(4+p.z*6)*dt*(p.k>.5?1:-1);if(p.x>HW/2+300)p.x=-HW/2-300;if(p.x<-HW/2-300)p.x=HW/2+300;
   const w=500+p.z*400,hh=110+p.z*80,px=cx+p.x;x.globalAlpha=A*(.4+p.z*.35)*(.7+.3*day);x.drawImage(SP.fog,px-w/2,p.y-hh/2,w,hh)}}
 else if(t===8){ // солнце: тёплое пятно, лучи и пылинки в свете
  const sx=cx-HW*.28,sy=PH*.1,br=1+.06*Math.sin(T*.5);const g=x.createRadialGradient(sx,sy,0,sx,sy,PW*.75*br);
  g.addColorStop(0,'rgba(255,236,196,.55)');g.addColorStop(.35,'rgba(255,214,170,.18)');g.addColorStop(1,'rgba(255,214,170,0)');x.globalAlpha=A;x.fillStyle=g;x.fillRect(0,0,PW,PH);
  x.save();x.translate(sx,sy);x.rotate(T*.02);for(let k=0;k<5;k++){x.rotate(1.256);x.globalAlpha=A*(.05+.03*Math.sin(T*.4+k));const rg=x.createLinearGradient(0,0,PH*1.1,0);rg.addColorStop(0,'rgba(255,240,210,.9)');rg.addColorStop(1,'rgba(255,240,210,0)');x.fillStyle=rg;
   x.beginPath();x.moveTo(0,0);x.lineTo(PH*1.1,-PH*.07);x.lineTo(PH*1.1,PH*.07);x.fill()}x.restore();
  for(const p of h.P){p.y+=Math.sin(T*.3+p.ph)*6*dt-2*dt;p.x+=Math.cos(T*.25+p.ph)*5*dt;if(p.y<-10)p.y=PH;
   const px=cx+p.x,e=edge(px,cx,HW);const tw=.4+.6*Math.sin(T*(1+p.k)+p.ph)**2;const sz=2+p.z*5;x.globalAlpha=A*e*tw*.7;x.drawImage(SP.gold,px-sz/2,p.y-sz/2,sz,sz)}}
 x.globalAlpha=1}
return{step};})();
window.WXL=WXL;
{const _ut=window.uiTick;window.uiTick=dt=>{if(_ut)_ut(dt);WXL.step(dt)}}

/* =====================================================================
   SofLuv · вкладка «Мы» — плитки (bento). Мало текста: всё главное видно на плитке,
   подробности открываются в шите. Ввод текста — только в шитах и в чате, поэтому
   клавиатура не пропадает, когда что-то обновилось.
   ===================================================================== */
const US=(()=>{
const UK='sofluv4-us';
var D2;try{D2=JSON.parse(localStorage.getItem(UK))}catch(e){}
if(!D2)D2={dreams:(window.SOFLUV_CONFIG&&SOFLUV_CONFIG.url)?[]:[{id:1,t:'Встретить рассвет на крыше',done:false},{id:2,t:'Поехать на Иссык-Куль вдвоём',done:false},{id:3,t:'Приготовить вместе что-то сложное',done:true,date:Date.now()-20*864e5}],cards:{me:{},her:{}}};
const sv=()=>{try{localStorage.setItem(UK,JSON.stringify(D2))}catch(e){}};
/* карточка «о себе»: [ключ, подпись, пример, раздел, широкое, вопрос малыша, для кого: a — все, m — он, f — она] */
const F=[
 ['bday','День рождения','12 марта','base',0,'когда у тебя день рождения?','a'],['city','Город','Алматы','base',0,'в каком ты сейчас городе?','a'],['love','Язык любви','','base',1,'как ты чувствуешь любовь сильнее всего?','a'],
 ['helps','Мне помогает','обнять и просто выслушать','hard',1,'что тебе помогает, когда тебе плохо?','a'],['avoid','Лучше не делать','не давать советов, пока не спрошу','hard',1,'чего лучше не делать, когда ты расстроен(а)?','a'],['calm','Меня успокаивает','прогулка, тёплый душ','hard',1,'что тебя успокаивает?','a'],
 ['food','Любимая еда','том ям','taste',0,'что ты любишь есть больше всего?','a'],['sweet','Сладкое','макарон','taste',0,'без какого сладкого не можешь?','a'],['drink','Кофе / напиток','флэт уайт на овсяном','taste',0,'какой твой кофе или напиток?','a'],
 ['flowers','Цветы','пионы','taste',0,'какие цветы тебе нравятся?','f'],['perfume','Парфюм','Molecule 01','taste',0,'какой у тебя любимый аромат?','f'],
 ['car','Машина мечты','Porsche 911','taste',0,'какая у тебя машина мечты?','m'],['team','Спорт / команда','Реал Мадрид','taste',0,'за кого болеешь или каким спортом живёшь?','m'],
 ['game','Игра','CS2, Sims, Stardew','taste',0,'во что любишь играть?','a'],['brand','Любимый бренд','Nike, COS','taste',0,'какой бренд одежды любишь?','a'],['music','Музыка','Земфира','taste',0,'что сейчас слушаешь?','a'],['movie','Фильм / сериал','Интерстеллар','taste',0,'какой фильм или сериал пересматриваешь?','a'],['color','Цвет','лавандовый','taste',0,'какой твой цвет?','a'],
 ['wish','Хочу в подарок','плёночный фотик','wish',1,'что бы ты хотел(а) в подарок?','a'],['trip','Куда хочу поехать','Япония весной','wish',1,'куда мечтаешь поехать вдвоём?','a'],
 ['ring','Кольцо','17','size',0,'какой у тебя размер кольца?','f'],['shoes','Обувь','38','size',0,'какой размер обуви?','a'],['clothes','Одежда','S / 44','size',0,'какой размер одежды?','a'],
 ['dislike','Не люблю / аллергия','орехи, громкие места','no',1,'что ты не любишь или на что аллергия?','a']];
const FG=[['base','Главное'],['hard','Когда мне плохо'],['taste','Вкусы'],['wish','Мечтаю'],['size','Размеры'],['no','Не люблю']];
const LOVE=['Слова','Время вместе','Подарки','Помощь','Прикосновения'];
const FI={bday:'cake',city:'building-2',love:'hand-heart',helps:'life-buoy',avoid:'ban',calm:'leaf',food:'utensils',sweet:'candy',drink:'coffee',flowers:'flower-2',perfume:'spray-can',
 car:'car',team:'trophy',game:'gamepad-2',brand:'tag',music:'music',movie:'clapperboard',color:'palette',wish:'gift',trip:'plane',ring:'gem',shoes:'footprints',clothes:'shirt',dislike:'ban'};
const GI={base:'star',hard:'life-buoy',taste:'heart',wish:'gift',size:'ruler',no:'ban'};
const QUICK={f:['flowers','ring','clothes','shoes','perfume','sweet','drink','wish','color','food'],m:['clothes','shoes','wish','brand','car','team','game','drink','sweet','food']};
const gOf=w=>w==='me'?(S.me.g||'m'):(S.pair.pg||(S.me.g==='f'?'m':'f'));
const fieldsFor=w=>{const gg=gOf(w);return F.filter(f=>f[6]==='a'||f[6]===gg)};
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const g=()=>S.me.g==='f';const P=()=>g()?'он':'она',Pg=()=>g()?'его':'её',Pd=()=>g()?'ему':'ей',Pn=()=>g()?'Он':'Она';
const pn=()=>S.pair.pname||Pn();const pet=()=>S.pet.name||'Малыш';
function anniv(){const s=S.pair.since?new Date(S.pair.since):new Date(Date.now()-214*864e5);const now=new Date();let a=new Date(now.getFullYear(),s.getMonth(),s.getDate());if(a<now)a.setFullYear(a.getFullYear()+1);return{days:Math.ceil((a-now)/864e5),date:a}}
const fmt=d=>d.toLocaleDateString('ru-RU',{day:'numeric',month:'long'});
function when(ts){const d=new Date(ts),n=new Date();const hm=d.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});if(d.toDateString()===n.toDateString())return hm;if(d.toDateString()===new Date(Date.now()-864e5).toDateString())return 'вчера '+hm;return fmt(d)}
function plural(n,a,b,c){n=Math.abs(n)%100;const n1=n%10;if(n>10&&n<20)return c;if(n1>1&&n1<5)return b;if(n1===1)return a;return c}
const hx=c=>'#'+c.map(v=>Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0')).join('');
/* аватар: своё фото из карточки (зашифровано) или цвет стихии */
const avOf=w=>{const c=D2.cards[w]||{};if(c.ava)return`url(${c.ava}) center/cover`;if(w==='pair'){const k=CR();return`linear-gradient(135deg,${hx(k.a)},${hx(k.b)})`}
 const el=EL[w==='me'?S.ans.el:((S.pair.ans&&S.pair.ans.el)||S.ans.elP)]||EL.water;return`linear-gradient(135deg,${el.a},${el.b})`};
const av=(w,c)=>`<i class="av ${c||''}" style="background:${avOf(w)}"></i>`;
const SK=(n,h)=>Array.from({length:n},()=>`<div class="sk" style="height:${h}px"></div>`).join('');
if(!S.push)S.push={need:1,fire:1,partner:1,notes:1,ritual:1};
let CERR='',CTRY=0,pendR=0;
function go(){render();const u=$('#us');if(u)u.scrollTop=0}

/* ---------- экран ---------- */
function render(){const u=$('#us');if(!u)return;
 const ae=document.activeElement;if(ae&&u.contains(ae)&&/INPUT|TEXTAREA/.test(ae.tagName)){if(!pendR){pendR=1;ae.addEventListener('blur',()=>{pendR=0;setTimeout(render,50)},{once:true})}return}
 const linked=!!S.pair.linked;const fi=MECH.streakInfo();let body='';
 if(CLOUD.on&&!CLOUD.ready()){
  if(CERR)body=`<div class="ucard emp"><div class="h3">Сервер не создал пару</div><div class="c">${esc(CERR)}</div><button class="btn dark" id="uRetry">Повторить</button></div>`;
  else{body=`<div class="skc">${SK(1,128)}<div class="bg2">${SK(4,150)}</div></div>`;if(CLOUD.me()&&!CTRY){CTRY=1;CLOUD.ensureCouple().then(()=>{CTRY=0;render()}).catch(e=>{CTRY=0;CERR=String(e&&e.message||e);render()})}}}
 else body=linked?pairView(fi):emptyView();
 u.style.setProperty('--acc',hx(CR().b));
 u.innerHTML=`<div class="uw"><div class="uhd"><div class="h1">Мы</div>${linked?`<button class="fireS ${fi.done?'on':''}" id="uFireS">${ic('flame')}${fi.n}</button>`:''}</div>${body}
</div>`;
 typo(u);bind();if(linked)syncDreams()}

/* плитка: id, иконка, подпись, крупно, мелко, класс, фон */
const T=(id,icon,lbl,big,small,cls,bg)=>`<button class="tl ${cls||'c-gray'}" id="${id}">${bg||''}<span class="ti">${ic(icon)}</span><span class="ta">${ic('arrow-up-right')}</span>
 <span class="tb">${big!=null&&big!==''?`<b class="tn">${big}</b>`:''}<span class="tlb">${lbl}</span>${small?`<small>${small}</small>`:''}</span></button>`;
const blobs=(a,b,c)=>`<span class="tbg"><i style="background:${a}"></i><i style="background:${b}"></i>${c?`<i style="background:${c}"></i>`:''}</span>`;

/* =====================================================================
   «Мы» сверху вниз, как читает человек:
   1) ОНА — профиль половинки: в сети ли, настроение, цикл, где, время. Тап — всё о ней + шпаргалка.
   2) Я — мой профиль тем же видом: что ей видно обо мне и чего не хватает (оранжевые пилюли — дела).
   3) Чат. 4) «Сегодня»: огонёк, вопрос дня. 5) «Вместе»: встреча, карта, моменты, мечты, мир, даты. 6) Настройки.
   ===================================================================== */
/* «в сети» / «был 5 мин назад» */
function seenTxt(){if(S.seenOff||!CLOUD.on)return'';const p=CLOUD.presence();const a=g()?'':'а';
 if(p.online)return'<span class="onl"><i></i>в сети</span>';if(!p.seen)return'';const s=(Date.now()-p.seen)/1e3;
 return`был${a} ${s<120?'только что':s<3600?Math.round(s/60)+' мин назад':s<6*3600?Math.round(s/3600)+' ч назад':'в '+when(p.seen).replace(/^вчера /,'вчера в ')}`}
/* пилюля: иконка или цветная точка, текст; need — оранжевая «сделай» */
const pill=(k,ico,txt,cls,dot)=>`<button class="pl2 ${cls||''}" data-pa="${k}">${dot?`<i class="dt" style="background:${dot}"></i>`:ic(ico,'xs')}<span>${txt}</span></button>`;
function herCard(){const mt=LDR.moodToday(),hc=CYC.her(),hn=LDR.herNow(),geo=GEO.view();const c=D2.cards.her;const FS=fieldsFor('her');const nf=FS.filter(f=>c[f[0]]).length;
 const mo=mt.her&&LDR.MOODS.find(m=>m[0]===mt.her);const tip=tipNow();const a=g()?'':'а';
 const loc=geo.pState==='on'||geo.pState==='old'?(geo.dist?`${geo.dist} от тебя`:'на карте'):geo.pState==='denied'?'локация запрещена':geo.pState==='off'?'локация выкл':'локация —';
 const pills=[mo?pill('mood','',esc(mo[1].replace('{a}',a).toLowerCase()),'',mo[2]):pill('mood','smile','настроение —','dim'),
  hc?pill('cyc','',esc(CYC.PH[hc.ph].n.toLowerCase())+(hc.full?` · ${hc.day} д.`:''),'',CYC.PH[hc.ph].c):'',
  pill('map','map-pin',loc,geo.pState==='on'||geo.pState==='old'?'':'dim'),
  hn.time&&hn.tzDiff?pill('now','clock',`у ${g()?'него':'неё'} ${hn.time}${hn.wx?' · '+esc(hn.wx):''}`):hn.wx?pill('now','cloud-sun',esc(hn.wx)):'',
  pill('her','sparkles',nf?`шпаргалка ${nf}/${FS.length}`:'шпаргалка пуста',nf?'':'dim')].filter(Boolean).join('');
 return`<div class="pcard her" id="pHer" role="button" tabindex="0"><div class="phd">${av('her','lg')}<div class="pn2"><div class="nn">${esc(pn())}</div><div class="ns" data-pres>${seenTxt()}</div></div>
  <button class="miss" id="uMiss" aria-label="Скучаю">${ic('heart')}</button></div>
  <div class="pills">${pills}</div>${tip&&tip[0]!=='lightbulb'||tip&&(mt.her&&['sad','anx','tired'].includes(mt.her)||hc&&['period','pms'].includes(hc.ph))?`<div class="tip2">${ic(tip[0],'sm')}<span>${esc(tip[1])}</span></div>`:''}</div>`}
function meCard(linked){const me=D2.cards.me||{};const FS=fieldsFor('me');const nf=FS.filter(f=>me[f[0]]).length;const mt=LDR.moodToday();const mo=mt.me&&LDR.MOODS.find(m=>m[0]===mt.me);
 const gs=GEO.state(),ps=PERM.pushState();const i=g()?CYC.info():null;const a=S.me.g==='f'?'а':'';
 const todo=[!me.ava?pill('ava','camera','+ фото','need'):'',nf<3?pill('me','user-round','+ о себе','need'):'',CLOUD.on&&ps!=='on'?pill('push','bell','уведомления выкл','need'):'',linked&&(gs==='off'||gs==='denied')?pill('loc','map-pin',gs==='denied'?'нет доступа к месту':'локация выкл','need'):''].filter(Boolean);
 const pills=[mo?pill('mymood','',esc(mo[1].replace('{a}',a).toLowerCase()),'',mo[2]):pill('mymood','smile','как ты сегодня?','need soft'),
  g()?(i?pill('mycyc','',i.late?`задержка ${i.late} д.`:`цикл · ${i.day} д.`,'',CYC.PH[i.ph].c):pill('mycyc','droplet','+ цикл','soft')):'',
  ...todo,linked&&gs==='on'?pill('loc','map-pin','локация вкл'):'',nf>=3?pill('me','user-round',`о себе ${nf}/${FS.length}`):''].filter(Boolean).join('');
 return`<div class="pcard me" id="pMe" role="button" tabindex="0"><div class="phd">${av('me','lg')}<div class="pn2"><div class="nn">${esc(S.me.name||'Я')}</div><div class="ns">${todo.length?`ещё ${todo.length} ${plural(todo.length,'шаг','шага','шагов')} — нажми на оранжевое`:linked?`так тебя видит ${esc(pn())}`:'твой профиль'}</div></div>${ic('chevron-right','sm')}</div>
  <div class="pills">${pills}</div></div>`}
function chatTile(){const msgs=window.__feed||[];const last=msgs.find(m=>m.kind!=='photo')||msgs[0];const un=unreadN();
 const lastTxt=last?(last.kind==='voice'?'Голосовое':last.kind==='photo'?'Фото':esc((last.body&&last.body.t)||'')):'Напиши первым';
 return`<button class="tl wide chatT c-blue" id="tChat"><span class="ti">${ic('message-circle')}</span>${un?`<b class="badge">${un}</b>`:`<span class="ta">${ic('arrow-up-right')}</span>`}
   <span class="tb"><span class="tlb">Чат</span><span class="cprev">${last?`<em>${last.who==='me'?'ты':esc(pn())}:</em> `:''}${lastTxt}</span>${last?`<small>${when(last.ts)}</small>`:''}</span></button>`}
const sec=t=>`<div class="usec">${t}</div>`;

/* ---------- половинки ещё нет ---------- */
function emptyView(){const pw=Pg();
 return`<div class="ucard emp">
  <div class="duo2"><i style="background:${avOf('pair')}"></i><i class="ghost">${ic('plus')}</i></div>
  <div class="h3">Позови ${pw}</div>
  <div class="c">${esc(pet())} станет общим. Здесь появятся ${pw} профиль, ваш чат и карта.</div>
  <button class="btn dark" id="uInv">${ic('user-plus')}Позвать ${pw}</button>
  <button class="btn ghost" id="uJoin">У меня есть приглашение</button></div>
 ${meCard(false)}
 <div class="bento">${T('tDates','calendar-days','Вместе',daysTogether(),plural(daysTogether(),'день','дня','дней'),'c-pink')}${T('tSet','settings','Настройки','','уведомления, аккаунт','c-gray')}</div>`}
const filledTxt=w=>{const FS=fieldsFor(w);const c=D2.cards[w];const n=FS.filter(f=>c[f[0]]).length;return n?`заполнено ${n} из ${FS.length}`:'пусто'};

/* ---------- пара ---------- */
function pairView(fi){const q2=LDR.q2Today(),md=LDR.meetDays();const ns=NAME.state();
 const ph=window.__photos||[];const lastPh=ph[0];const geo=GEO.view();
 const q2s=q2.me&&q2.her?'оба ответили':q2.me?`ждём ${esc(pn())}`:q2.her?`${esc(pn())} ответил${g()?'':'а'} · ${ic('lock','xs')}`:'ответь первым';
 const dreams=D2.dreams,done=dreams.filter(d=>d.done).length;const fight=LDR.fighting();const pz=S.ldr.peace||{};
 return`${herCard()}
 ${meCard(true)}
 <div class="bento">${chatTile()}</div>
 ${ns==='choose'||ns==='voted'?`<button class="ucard nmC" id="uName"><i class="li">${ic('sparkles')}</i><div><div class="kk">имя малыша</div><div class="t">${esc(S.pet.prop.me)} или ${esc(S.pet.prop.her)}?</div></div><span class="arr2">${ns==='voted'?'ждём':'выбрать'}</span></button>`:''}
 ${fight?`<button class="ucard lostC peaceC" id="uPeace">${ic('heart-handshake','sm')}<span>${pz.her&&!pz.me?`${esc(pn())} хочет помириться — нажми`:'Вы в ссоре · нажми «мир», когда будешь готов'+(S.me.g==='f'?'а':'')}</span></button>`:''}
 ${fi.lost?`<button class="ucard lostC" id="uRestore">${ic('rotate-ccw','sm')}<span>Огонёк погас на ${fi.lost}. Вернуть</span></button>`:''}
 ${sec('сегодня')}
 <div class="bento">
  ${T('tFire','flame','Огонёк',fi.n,`<span class="who2"><i class="${fi.me?'ok':''}">${av('me')}${fi.me?`<b>${ic('check','xs')}</b>`:''}</i><i class="${fi.her?'ok':''}">${av('her')}${fi.her?`<b>${ic('check','xs')}</b>`:''}</i><em>${fi.me&&fi.her?'засчитан':fi.me?'ждём':'твой ход'}</em></span>`,'c-orange'+(fi.risk?' risk':''))}
  ${T('tQ2','circle-help','Вопрос дня','',`<span class="qtx">${esc(LDR.q2Text())}</span><span class="qst ${q2.her&&!q2.me?'hot':''}">${q2s}</span>`,'q2 c-violet')}
 </div>
 ${sec('вместе')}
 <div class="bento">
  ${T('tMeet','calendar-heart','Встреча',md!=null?(md===0?'сегодня':md):'',md!=null?(md===0?'вы увидитесь':plural(md,'день','дня','дней')):'поставь дату','c-pink')}
  ${T('tMap','map-pin','Карта',geo.pState==='on'||geo.pState==='old'?(geo.dist||''):'',locLine(geo),'map c-blue'+(geo.state==='denied'||geo.state==='off'?' hot':''))}
  ${T('tMom','images','Моменты',ph.length||'',ph.length?'фото':'ваши фото','mom c-green'+(lastPh?' ph':''),lastPh&&lastPh.body&&lastPh.body.thumb?`<span class="tphoto" style="background-image:url(${lastPh.body.thumb})"></span>`:'')}
  ${T('tDreams','star','Мечты',dreams.length?`${done}<s>/${dreams.length}</s>`:'',dreams.length?'сбылось':'что сделать вместе','c-yellow')}
  ${T('tDates','calendar-days','Вместе',daysTogether(),plural(daysTogether(),'день','дня','дней'),'c-rose')}
  ${T('tPeace','heart-handshake','Мир',fight?(pz.her&&!pz.me?'1/2':'ждём'):'',fight?'вы в ссоре':'если поссорились',fight?'hot c-gray':'c-gray')}
 </div>
 ${sec('')}
 <div class="bento">${T('tSet','settings','Настройки','','уведомления, пара, аккаунт','wide set c-gray')}</div>`}
/* тапы по пилюлям: каждая ведёт прямо туда, куда надо */
function pillGo(k){({mood:openHerNow,cyc:openCycle,map:openMap,now:openHerNow,her:openHer,ava:()=>{openMe();const b=$('#avUp');if(b)b.click()},me:openMe,
 push:()=>PERM.openPush(),loc:openLoc,mymood:openMood,mycyc:openCycle}[k]||openHerNow)()}
/* обновить только «в сети», без перерисовки всего экрана */
function presence(){$$('[data-pres]').forEach(e=>e.innerHTML=seenTxt());const c=$('#chSub');if(c)c.innerHTML=chatSub()}
setInterval(()=>{if(window.TAB==='us')presence()},30e3);

/* одна главная подсказка: что сделать прямо сейчас (понятно любому) */
function tipNow(){const mt=LDR.moodToday(),hc=CYC.her(),q2=LDR.q2Today(),md=LDR.meetDays();
 if(mt.her&&['sad','anx','tired'].includes(mt.her))return['lightbulb',LDR.fill(LDR.CARE[mt.her])];
 if(hc&&(hc.ph==='period'||hc.ph==='pms'))return['lightbulb',CYC.PH[hc.ph].tip];
 if(q2.her&&!q2.me)return['circle-help',`${pn()} ответил${g()?'':'а'} на вопрос дня — ответь, чтобы увидеть`];
 if(md===0)return['calendar-heart','Сегодня встреча'];if(md===1)return['calendar-heart','Завтра встреча'];
 if(mt.her)return['lightbulb',LDR.fill(LDR.CARE[mt.her])];return null}
function keyCard(){return`<div class="ucard emp" style="text-align:left;align-items:stretch"><div class="h3">Новый телефон?</div><div class="c" style="margin:6px 0 12px">Чат и фото зашифрованы ключом пары. Попроси ${Pg()}: «Мы» → Настройки → Приглашение → отправить ссылку. Открой её здесь — ключ вернётся. Или вставь секрет пары.</div>
 <button class="btn dark" id="kOpen">Вставить ссылку или секрет</button></div><div class="ugap"></div>`}

/* ---------- кнопки ---------- */
function bind(){const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
 on('#uRetry',()=>{CERR='';render()});
 $$('#us [data-pa]').forEach(b=>b.onclick=e=>{e.stopPropagation();pillGo(b.dataset.pa)});
 const pc=(id,f)=>{const e=$(id);if(e){e.onclick=f;e.onkeydown=k=>{if(k.key==='Enter')f()}}};pc('#pHer',openHerNow);pc('#pMe',openMe);on('#uPeace',openPeace);
 on('#kOpen',()=>{sheet(`<div class="kk">ключ пары</div><div class="h2">Открыть записки</div><label class="field"><input id="kI" autocomplete="off" autocapitalize="characters" placeholder="Ссылка или секрет"></label><button class="btn dark" id="kGo">Открыть</button>`);
  $('#kGo').onclick=async()=>{if(await CLOUD.enterSecret($('#kI').value)){toast('Ключ на месте');closeSheet();render()}else toast('Не подошло: проверь секрет или ссылку')}});
 on('#uInv',openInvite);on('#uJoin',openJoin);on('#uFireS',openCare);
 on('#uSt',openHerNow);on('#tChat',()=>openChat());on('#tMap',openMap);on('#tMood',openMood);on('#tQ2',openQ2);on('#tMeet',openMeet);on('#tFire',openCare);
 on('#tCyc',openCycle);on('#tHer',openHer);on('#tMom',openMoments);on('#tDreams',openDreams);on('#tDates',openDates);on('#tPeace',openPeace);on('#tMe',openMe);on('#tSet',openSettings);
 on('#uName',()=>NAME.openChoose());on('#uRestore',()=>{if(MECH.restore())render()});
 on('#uNoteB',()=>openChat(null,true));
 on('#uMiss',e=>{e&&e.stopPropagation();MECH.on('miss');tab('home');setTimeout(()=>{if(M.room===0&&M.mode==='idle')goVisit();toast(`${pet()} полетел сказать, что ты скучаешь`,'#FF8AB8')},350)});
 on('#uPh',()=>pickPhoto());
 const mic=$('#uMic');if(mic)holdRec(mic,()=>{tab('home');setTimeout(()=>{if(M.room===0&&M.mode==='idle')goVisit()},400)});
 if(S.pair.linked)refreshFeed()}

/* ---------- запись голоса: держи — говори — отпусти. Увёл палец — отмена ---------- */
function holdRec(btn,after,cond){let t0=0,armed=false;const lb=btn.querySelector('span');const lb0=lb?lb.textContent:'';
 const set=(on)=>{btn.classList.toggle('rec',on);if(lb)lb.textContent=on?'Говори…':lb0};
 btn.oncontextmenu=e=>e.preventDefault();
 btn.onpointerdown=async e=>{if(cond&&!cond())return;e.preventDefault();try{btn.setPointerCapture(e.pointerId)}catch(_){}t0=Date.now();armed=true;MEDIA.unlock();
  try{await MEDIA.recStart();if(!armed){MEDIA.recCancel();return}set(true);if(navigator.vibrate)navigator.vibrate(15)}catch(err){armed=false;set(false);toast(/denied|NotAllowed/i.test(String(err&&err.name))?'Нет доступа к микрофону — разреши в настройках':(err.message||'Микрофон недоступен'))}};
 const end=async(cancel)=>{if(!armed)return;armed=false;set(false);let r=null;
  if(!MEDIA.recording()){r=MEDIA.recStop.last;MEDIA.recStop.last=null;if(!r){MEDIA.recCancel();if(Date.now()-t0<500)toast('Удерживай, пока говоришь');return}}
  else if(cancel){MEDIA.recCancel();toast('Отменено');return}
  else r=await MEDIA.recStop();if(!r||r.dur<.7){toast('Удерживай, пока говоришь');return}
  if(chatOpen()){sendItem('voice',{mime:r.mime,dur:r.dur},r.blob);return}
  try{await sendRetry('voice',{mime:r.mime,dur:r.dur},r.blob);toast(`${pet()} понёс голосовое`,'#B89BFF');refreshFeed(true);after&&after()}catch(err){toast('Не отправилось — проверь интернет');CLOUD.reportErr('voice',err)}};
 btn.onpointerup=()=>end(false);btn.onpointercancel=()=>end(true);
 btn.onpointerleave=e=>{if(armed&&e.pointerType!=='mouse'){const r=btn.getBoundingClientRect();if(e.clientY<r.top-60)end(true)}}}
/* отправка с повтором: сеть на телефоне рвётся — пробуем 3 раза с паузой */
async function sendRetry(kind,payload,blob){let err;for(let i=0;i<3;i++){try{return await MEDIA.send(kind,payload,blob)}catch(e){err=e;await new Promise(r=>setTimeout(r,800*(i+1)*(i+1)))}}throw err}
function pickPhoto(){const inp=$('#upMom');inp.multiple=true;inp.onchange=async e=>{const fs=[...e.target.files].slice(0,10);e.target.value='';if(!fs.length)return;
 if(!chatOpen())toast(fs.length>1?`Отправляем ${fs.length} фото…`:'Отправляем фото…');
 for(const f of fs){try{const p=await MEDIA.photo(f);const it=sendItem('photo',{mime:p.mime,w:p.w,h:p.h,thumb:p.thumb},p.blob,URL.createObjectURL(p.blob));
   if(!chatOpen()){const w=setInterval(()=>{if(!it.pend){clearInterval(w);if(!it.fail)toast(`${pet()} понёс фото`,'#B89BFF')}},400)}}
  catch(err){toast(err&&err.message&&/МБ|формат/.test(err.message)?err.message:'Это фото не открывается');CLOUD.reportErr('photo',err)}}};inp.click()}

/* ---------- лента для плиток и чата ---------- */
let feedT=0;async function refreshFeed(force){if(!force&&Date.now()-feedT<8000)return;feedT=Date.now();let items=[];try{items=await MEDIA.list()}catch(e){return}
 const a=JSON.stringify(items.map(i=>i.id+(i.row&&i.row.seen_at||''))),b=JSON.stringify((window.__feed||[]).map(i=>i.id+(i.row&&i.row.seen_at||'')));
 window.__feed=items;window.__photos=items.filter(i=>i.kind==='photo');navBadge();if(a!==b&&window.TAB==='us')render()}
function navBadge(){const b=document.querySelector('#nav button[data-t=us]');if(b){const n=unreadN();b.dataset.n=n?(n>9?'9+':n):''}}
const unreadN=()=>(window.__feed||[]).filter(i=>i.who!=='me'&&i.row&&!i.row.seen_at&&i.kind!=='answer').length;
function unread(){refreshFeed(true)}

/* ---------- чат: записки, голосовые, фото ----------
   Как в мессенджерах: сообщение появляется сразу (часики → ✓ → ✓✓ прочитано), не ушло — красная метка, тап — повторить.
   Сверху — «в сети / печатает… / был N мин назад». Листаешь вверх — подгружаются старые. Долгий тап — копировать / удалить у обоих.
   Фото: сразу видно в чате, несколько за раз, просмотр листается свайпом. */
let chatEl=null;const CH={items:[],more:true,busy:false};
function chatOpen(){return !!(chatEl&&chatEl.classList.contains('on'))}
function chatSub(){const p=CLOUD.on?CLOUD.presence():{};return p.typing?'<span class="onl typ">печатает<i></i><i></i><i></i></span>':(seenTxt()||`${esc(pet())} носит ваши сообщения`)}
function openChat(focusId,typing){if(!chatEl){chatEl=document.createElement('div');chatEl.id='chat';document.body.appendChild(chatEl)}
 chatEl.innerHTML=`<div class="chd"><button class="chx" id="chX">${ic('chevron-left')}</button><button class="avv" id="chAv">${av('her')}</button><div class="chn" id="chN"><b>${esc(pn())}</b><small id="chSub">${chatSub()}</small></div></div>
  <div class="chl" id="chL"><div class="chsk">${SK(3,44)}</div></div>
  <div class="chi"><button class="chb" id="chPh" aria-label="Фото">${ic('image-plus')}</button><div class="chf"><textarea id="chT" rows="1" maxlength="1000" placeholder="Сообщение" enterkeyhint="send"></textarea></div><button class="chb go mic" id="chGo" aria-label="Голос или отправить">${ic('mic')}</button></div>`;
 chatEl.classList.add('on');document.body.classList.add('chon');
 $('#chX').onclick=closeChat;$('#chAv').onclick=()=>viewAva('her');$('#chN').onclick=()=>{closeChat();openHerNow()};$('#chPh').onclick=pickPhoto;
 const ta=$('#chT'),go=$('#chGo');
 // черновик не теряется, если закрыл чат
 ta.value=S.draft||'';const sync=()=>{const has=!!ta.value.trim();go.classList.toggle('mic',!has);go.innerHTML=ic(has?'arrow-up':'mic');ta.style.height='auto';ta.style.height=Math.min(120,ta.scrollHeight)+'px'};sync();
 ta.oninput=()=>{sync();S.draft=ta.value;clearTimeout(ta.sv);ta.sv=setTimeout(save,600);if(ta.value.trim()&&CLOUD.on)CLOUD.typing()};
 ta.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!/iPhone|iPad|Android/.test(navigator.userAgent)){e.preventDefault();sendTxt()}};
 const sendTxt=()=>{const v=ta.value.trim();if(!v)return;ta.value='';S.draft='';save();sync();sendItem('text',{t:v})};
 holdRec(go,null,()=>!ta.value.trim());
 go.onclick=()=>{if(ta.value.trim()){sendTxt();ta.focus()}};
 const L=$('#chL');L.onscroll=()=>{if(L.scrollTop<120)chatMore()};
 chatLoad(focusId);if(typing)setTimeout(()=>ta.focus(),320)}
function closeChat(){if(!chatEl)return;chatEl.classList.remove('on');document.body.classList.remove('chon');MEDIA.stop();msgMenu(null);const a=document.activeElement;a&&a.blur&&a.blur();refreshFeed(true)}
/* отправка любого сообщения: сразу в ленту, потом на сервер; не ушло — тап по нему повторяет */
function sendItem(kind,body,blob,local){const tmp={id:'t'+Date.now()+Math.random().toString(36).slice(2,6),kind,who:'me',ts:Date.now(),body,pend:1,blob};
 if(local)phCache.set(tmp.id,local);CH.items.push(tmp);if(chatOpen())addMsg(tmp,true);
 const run=async()=>{tmp.pend=1;tmp.fail=0;paint(tmp);
  try{const row=await sendRetry(kind,body,blob);tmp.pend=0;if(row&&row.id){if(local)phCache.set(row.id,local);tmp.id=row.id;tmp.row=row.at?row:null;if(tmp.el)tmp.el.dataset.id=row.id}paint(tmp);refreshFeed(true)}
  catch(e){tmp.pend=0;tmp.fail=1;paint(tmp);toast(e&&/заблок/.test(e.message)?e.message:'Не отправилось — нажми на сообщение, чтобы повторить');CLOUD.reportErr('send-'+kind,e)}};
 tmp.retry=run;run();return tmp}
/* статус своего сообщения: часики · ✓ доставлено · ✓✓ прочитано · ! не ушло */
function stIc(it){if(it.who!=='me')return'';if(it.fail)return`<i class="st fail">!</i>`;if(it.pend)return`<i class="st">${ic('clock-3','xs')}</i>`;return`<i class="st ${it.row&&it.row.seen_at?'rd':''}">${ic(it.row&&it.row.seen_at?'check-check':'check','xs')}</i>`}
function paint(it){const el=it.el;if(!el)return;el.classList.toggle('pend',!!it.pend);el.classList.toggle('fail',!!it.fail);const s=el.querySelector('small');if(s)s.innerHTML=tmTxt(it)+stIc(it)}
const tmTxt=it=>new Date(it.ts).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});
const dayTxt=ts=>{const w=when(ts);return /^\d\d:\d\d$/.test(w)?'Сегодня':w.startsWith('вчера')?'Вчера':w};
async function chatLoad(focusId){const L=$('#chL');if(!L)return;let items;
 try{items=await MEDIA.list(50,null,true)}catch(e){if(!CH.items.length)L.innerHTML=`<div class="chemp"><div class="h3">Нет связи</div><div class="c">Сообщения появятся, когда вернётся интернет</div><button class="btn ghost" id="chRe">Повторить</button></div>`;const r=$('#chRe');if(r)r.onclick=()=>chatLoad();return}
 const pend=CH.items.filter(i=>i.pend||i.fail);CH.items=items.filter(i=>i.kind!=='answer').reverse().concat(pend);CH.more=items.length>=50;
 renderMsgs();L.scrollTop=L.scrollHeight;
 if(focusId){const f=L.querySelector(`[data-id="${focusId}"]`);if(f){f.scrollIntoView({block:'center'});f.classList.add('flash')}}
 seenAll()}
function renderMsgs(){const L=$('#chL');if(!L)return;
 if(!CH.items.length){L.innerHTML=`<div class="chemp">${av('pair','xl')}<div class="h3">Здесь будут ваши записки, голосовые и фото</div><div class="c">${esc(pet())} отнесёт ${Pd()} всё, что напишешь</div></div>`;return}
 L.innerHTML=CH.more?'<div class="chmore">'+SK(1,30)+'</div>':'';CH.items.forEach((it,i)=>addMsg(it,false,CH.items[i-1]))}
/* старые сообщения при прокрутке вверх — позиция не прыгает */
async function chatMore(){if(!CH.more||CH.busy||!CH.items.length)return;const first=CH.items.find(i=>i.row);if(!first)return;CH.busy=true;
 try{const old=(await MEDIA.list(50,first.row.at,true)).filter(i=>i.kind!=='answer').reverse();CH.more=old.length>=50;
  const L=$('#chL');const h=L.scrollHeight,t=L.scrollTop;CH.items=old.concat(CH.items);renderMsgs();L.scrollTop=L.scrollHeight-h+t}catch(e){}CH.busy=false}
function seenAll(){const ids=CH.items.filter(i=>i.who!=='me'&&i.row&&!i.row.seen_at).map(i=>i.id);if(!ids.length)return;
 const now=new Date().toISOString();CH.items.forEach(i=>{if(ids.includes(i.id))i.row.seen_at=now});(window.__feed||[]).forEach(i=>{if(ids.includes(i.id)&&i.row)i.row.seen_at=now});CLOUD.markSeen(ids);navBadge()}
function addMsg(it,scroll,prev){const L=$('#chL');if(!L)return;const ce=L.querySelector('.chemp,.chsk');if(ce)ce.remove();
 if(prev===undefined){const ms=CH.items;prev=ms[ms.indexOf(it)-1]}
 if(!prev||new Date(prev.ts).toDateString()!==new Date(it.ts).toDateString()){const x=document.createElement('div');x.className='chday';x.textContent=dayTxt(it.ts);L.appendChild(x)}
 const el=document.createElement('div');it.el=el;el.dataset.id=it.id;
 const tail=!prev||prev.who!==it.who||it.ts-prev.ts>5*6e4;   // подряд от одного — пузыри склеиваются
 el.className=`msg ${it.who==='me'?'me':'her'} ${it.kind} ${tail?'':'cont'}`;const tm=`<small>${tmTxt(it)}${stIc(it)}</small>`;
 if(it.kind==='voice'){const dur=(it.body&&it.body.dur)||0;el.innerHTML=`<button class="vp">${ic('play')}</button><span class="wv">${Array.from({length:22},(_,k)=>`<i style="height:${6+Math.round(Math.abs(Math.sin((it.id+'').length*k*.7+k))*14)}px"></i>`).join('')}</span><span class="vd">${Math.round(dur)}″</span>${tm}`;
  const b=el.querySelector('.vp'),bars=[...el.querySelectorAll('.wv i')];
  b.onclick=e=>{e.stopPropagation();if(it.pend||it.fail)return;MEDIA.play(it,{load:()=>{el.classList.add('ld')},start:()=>{el.classList.remove('ld');el.classList.add('pl');b.innerHTML=ic('pause')},
   prog:(k,t)=>{bars.forEach((x,j)=>x.classList.toggle('on',j/bars.length<k));el.querySelector('.vd').textContent=Math.round(t)+'″'},
   end:()=>{el.classList.remove('pl','ld');b.innerHTML=ic('play');bars.forEach(x=>x.classList.remove('on'));el.querySelector('.vd').textContent=Math.round(dur)+'″'}})}}
 else if(it.kind==='photo'){const th=it.body&&it.body.thumb||'';const r=it.body&&it.body.w&&it.body.h?it.body.h/it.body.w:1;
  el.innerHTML=`<button class="ph" style="aspect-ratio:${1/Math.min(1.4,Math.max(.7,r))}"><span class="pb" style="background-image:url(${th})"></span><img alt=""><em class="phx">${ic('rotate-ccw','sm')}</em>${tm}</button>`;
  el.querySelector('.ph').onclick=()=>{if(it.fail)return it.retry&&it.retry();openViewer(it)};lazyPhoto(it,el.querySelector('img'))}
 else el.innerHTML=`<span class="tx">${linkify(esc(it.body&&(it.body.t||it.body.a)||''))}</span>${tm}`;
 if(it.pend)el.classList.add('pend');if(it.fail)el.classList.add('fail');
 el.addEventListener('click',e=>{if(it.fail&&it.retry&&it.kind!=='photo'){e.preventDefault();it.retry()}});
 longPress(el,()=>msgMenu(it));
 L.appendChild(el);if(scroll)L.scrollTop=L.scrollHeight}
const linkify=t=>t.replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>');
function longPress(el,f){let t=null,x=0,y=0;el.addEventListener('pointerdown',e=>{x=e.clientX;y=e.clientY;t=setTimeout(()=>{t=null;if(navigator.vibrate)navigator.vibrate(12);f()},480)});
 const no=()=>{clearTimeout(t);t=null};el.addEventListener('pointerup',no);el.addEventListener('pointercancel',no);el.addEventListener('pointermove',e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>8)no()});el.addEventListener('contextmenu',e=>e.preventDefault())}
/* меню сообщения: копировать, сохранить фото, удалить у обоих (только своё) */
function msgMenu(it){const old=document.getElementById('chM');if(old)old.remove();if(!it||!it.el)return;
 const acts=[it.kind==='text'?['copy','Копировать','cp']:null,it.kind==='photo'&&!it.pend?['download','Сохранить фото','sv']:null,it.who==='me'&&it.row&&CLOUD.on?['trash-2','Удалить у обоих','del']:null,it.fail?['rotate-ccw','Отправить ещё раз','re']:null].filter(Boolean);
 if(!acts.length)return;const m=document.createElement('div');m.id='chM';m.className='chmenu';
 m.innerHTML=`<div class="chmb"></div><div class="chmp">${acts.map(([i,t,k])=>`<button data-k="${k}" class="${k==='del'?'red':''}">${ic(i,'sm')}<span>${t}</span></button>`).join('')}</div>`;
 chatEl.appendChild(m);it.el.classList.add('sel');const r=it.el.getBoundingClientRect();const p=m.querySelector('.chmp');
 p.style.top=Math.min(innerHeight-60-acts.length*48,Math.max(70,r.bottom+8))+'px';p.style[it.who==='me'?'right':'left']='14px';
 const close=()=>{m.remove();it.el&&it.el.classList.remove('sel')};m.querySelector('.chmb').onclick=close;
 m.querySelectorAll('button').forEach(b=>b.onclick=async()=>{close();const k=b.dataset.k;
  if(k==='cp'){try{await navigator.clipboard.writeText(it.body.t||'');toast('Скопировано')}catch(e){toast('Не получилось скопировать')}}
  if(k==='sv')MEDIA.save(it);if(k==='re')it.retry&&it.retry();
  if(k==='del'){try{await CLOUD.delNote(it.row);noteDel(it.id)}catch(e){toast('Не удалилось — проверь интернет')}}})}
/* фото в чате: грузим только те, что видно; не открылось — честно говорим */
const phCache=new Map();let io=null;
function lazyPhoto(it,img){const show=u=>{img.onload=()=>img.classList.add('in');img.src=u};if(phCache.has(it.id))return show(phCache.get(it.id));if(it.pend||it.fail)return;
 if(!io)io=new IntersectionObserver(es=>es.forEach(async e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const x=e.target.__it;
  try{const b=await MEDIA.blobOf(x);if(b){const u=URL.createObjectURL(b);phCache.set(x.id,u);e.target.onload=()=>e.target.classList.add('in');e.target.src=u}}
  catch(_){const ph=e.target.closest('.ph');if(ph)ph.classList.add('bad')}}),{rootMargin:'300px'});
 img.__it=it;io.observe(img)}
/* пришло от неё, пока чат открыт */
function chatAdd(row){if(!chatOpen())return false;if(row.kind==='answer')return true;if(CH.items.some(i=>i.id===row.id))return true;
 SEC.dec(row.box).then(body=>{const it={id:row.id,kind:row.kind,row,ts:Date.parse(row.at),who:'her',body};CH.items.push(it);const L=$('#chL');const near=L&&L.scrollHeight-L.scrollTop-L.clientHeight<160;addMsg(it,near);
  if(document.visibilityState==='visible'){row.seen_at=new Date().toISOString();CLOUD.markSeen([row.id])}presence()});return true}
/* она прочитала / удалила — обновляем галочки и ленту */
function noteUpd(row){const it=CH.items.find(i=>i.id===row.id);if(it){it.row=Object.assign(it.row||{},row);paint(it)}
 const f=(window.__feed||[]).find(i=>i.id===row.id);if(f&&f.row)f.row.seen_at=row.seen_at}
function noteDel(id){const it=CH.items.find(i=>i.id===id);if(it&&it.el){const el=it.el;el.classList.add('gone');setTimeout(()=>el.remove(),300)}CH.items=CH.items.filter(i=>i.id!==id);
 window.__feed=(window.__feed||[]).filter(i=>i.id!==id);window.__photos=(window.__feed||[]).filter(i=>i.kind==='photo');if(!chatOpen()&&window.TAB==='us')render()}
/* интернет вернулся — сами дошлём то, что не ушло */
addEventListener('online',()=>{CH.items.filter(i=>i.fail&&i.retry).forEach((i,k)=>setTimeout(i.retry,400*k))});
/* клавиатура на iPhone сжимает экран — держим последние сообщения на виду */
if(window.visualViewport)visualViewport.addEventListener('resize',()=>{const L=$('#chL');if(chatOpen()&&L&&L.scrollHeight-L.scrollTop-L.clientHeight<220)setTimeout(()=>L.scrollTop=L.scrollHeight,60)});
/* открыть чат из уведомления: ждём, пока приложение загрузится */
function goChat(n){n=n||0;if(n>40)return;if(OB.stage!=='home'||!S.pair.linked||(CLOUD.on&&!CLOUD.ready())){setTimeout(()=>goChat(n+1),500);return}
 if(window.TAB!=='us')tab('us');if(!chatOpen())openChat()}
if(navigator.serviceWorker)navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.go==='chat')goChat()});
if(location.hash==='#chat'){history.replaceState(null,'',location.pathname+location.search);setTimeout(goChat,800)}
/* просмотр: все фото переписки листаются свайпом */
function openViewer(it){const ph=CH.items.filter(i=>i.kind==='photo'&&!i.fail);const list=ph.length&&ph.includes(it)?ph:(window.__photos||[]).slice().reverse();
 MEDIA.gallery(list.length?list:[it],Math.max(0,list.indexOf(it)),{cache:phCache,cap:i=>`${i.who==='me'?'Ты':esc(pn())} · ${when(i.ts)}`})}

/* ---------- шиты ---------- */
function sheet(html){const s=$('#uSheet');s.querySelector('.pn').innerHTML=`<div class="grab"></div><button class="shx" aria-label="Закрыть">${ic('x')}</button>`+html;typo(s);s.classList.add('on');s.querySelector('.sc').onclick=closeSheet;s.querySelector('.shx').onclick=closeSheet;s.querySelector('.pn').scrollTop=0;
 s.querySelectorAll('[data-ava]').forEach(b=>b.onclick=()=>viewAva(b.dataset.ava))}
function closeSheet(){$('#uSheet').classList.remove('on');const a=document.activeElement;a&&a.blur&&a.blur();if(window.TAB==='us')setTimeout(render,250)}
const H=(k,t,sub)=>`<div class="kk">${k}</div><div class="h2">${t}</div>${sub?`<div class="sub">${sub}</div>`:''}`;

/* её профиль целиком: в сети, сейчас (настроение, цикл, где, время), подсказка, шпаргалка, идеи */
function openHerNow(toCheat){const mt=LDR.moodToday(),hn=LDR.herNow(),hc=CYC.her(),geo=GEO.view();const mo=mt.her&&LDR.MOODS.find(m=>m[0]===mt.her);const a=g()?'':'а';
 const rows=[['smile','Настроение',mo?mo[1].replace('{a}',a):'не отметил'+a,''],hc?['droplet','Цикл',CYC.PH[hc.ph].n+(hc.full?` · день ${hc.day}`:''),'cyc']:null,
  ['map-pin','Где',geo.pState==='on'||geo.pState==='old'?(geo.dist?`${geo.dist} от тебя · ${geo.pAgo}`:geo.pAgo):herLoc(geo),'map'],
  hn.time?['clock',`Время у ${Pg()}`,hn.time+(hn.tzDiff?'':' · как у тебя'),'']:null,hn.wx?['cloud-sun','Погода',hn.wx,'']:null].filter(Boolean);
 const tips=[mt.her?LDR.fill(LDR.CARE[mt.her]):'',hc?CYC.PH[hc.ph].him:''].filter(Boolean);
 sheet(`<div class="hn"><button class="avv" data-ava="her">${av('her','xl')}</button><div class="h2">${esc(pn())}</div><div class="c" data-pres>${seenTxt()}</div></div>
  <div class="acts3"><button id="hpChat">${ic('message-circle','sm')}<span>Написать</span></button><button id="hpMiss">${ic('heart','sm')}<span>Скучаю</span></button><button id="hpMap">${ic('map-pin','sm')}<span>Карта</span></button></div>
  <div class="kk sec2">сейчас</div>
  <div class="lst nowl">${rows.map(([i,k,v,go])=>`<button ${go?`data-go="${go}"`:'disabled'}><i>${ic(i,'sm')}</i><span>${k}</span><em>${esc(v)}</em>${go?ic('chevron-right','sm'):''}</button>`).join('')}</div>
  ${tips.map(t=>`<div class="tip2 big">${ic('lightbulb','sm')}<span>${esc(t)}</span></div>`).join('')}
  <div id="cheat">${cheatHTML()}</div>`);
 $('#hpChat').onclick=()=>{closeSheet();openChat()};$('#hpMap').onclick=openMap;
 $('#hpMiss').onclick=()=>{closeSheet();MECH.on('miss');tab('home');setTimeout(()=>{if(M.room===0&&M.mode==='idle')goVisit();toast(`${pet()} полетел сказать, что ты скучаешь`,'#FF8AB8')},350)};
 $$('#uSheet .nowl [data-go]').forEach(b=>b.onclick=()=>({mood:()=>{},cyc:openCycle,map:openMap}[b.dataset.go]||(()=>{}))());
 cheatBind();if(toCheat===true){const c=$('#cheat');if(c)setTimeout(()=>c.scrollIntoView({behavior:'smooth',block:'start'}),300)}}

/* настроение: малыш + ползунок + чёрная кнопка */
function openMood(){const mt=LDR.moodToday();const MS=LDR.MOODS;let i=Math.max(0,MS.findIndex(m=>m[0]===mt.me));if(!mt.me)i=1;
 sheet(`${H('как ты',`Как ты сегодня?`)}
  <div class="mface" id="mF"><span class="ey"><i></i><i></i></span><svg viewBox="0 0 60 30" class="mo"><path id="mP" d=""/></svg></div>
  <div class="mlbl" id="mL"></div>
  <input type="range" class="mrange" id="mR" min="0" max="${MS.length-1}" step="1" value="${i}">
  <div class="mticks">${MS.map(m=>`<i style="background:${m[2]}"></i>`).join('')}</div>
  <button class="btn dark pill" id="mOk">Готово</button>`);
 const R=$('#mR'),F2=$('#mF'),Lb=$('#mL'),Pp=$('#mP');const curve=[14,8,0,-8,-6];
 const upd=()=>{const m=MS[+R.value];F2.style.setProperty('--c',m[2]);Lb.textContent=m[1].replace('{a}',g()?'а':'');const c=curve[+R.value];Pp.setAttribute('d',`M14 14 Q30 ${14+c} 46 14`);F2.classList.toggle('anx',m[0]==='anx');R.style.setProperty('--c',m[2])};
 R.oninput=()=>{upd();if(navigator.vibrate)navigator.vibrate(5)};upd();
 $('#mOk').onclick=()=>{LDR.setMood(MS[+R.value][0]);closeSheet();toast('Отмечено');if(window.KIN)KIN.refresh()}}

/* вопрос дня */
function openQ2(){const q2=LDR.q2Today();const nm=esc(pn());
 const row=(w,name,body,cls)=>`<div class="ar ${cls||''}">${av(w)}<div><small>${name}</small>${body}</div></div>`;
 const her=q2.her?(q2.me?row('her',nm,`<p>${esc(q2.her)}</p>`):row('her',nm,`<span class="bars"><i></i><i></i></span>`,'sealed')):row('her',nm,`<p class="mu">ещё не ответил${g()?'':'а'}</p>`,'wait');
 sheet(`${H('вопрос дня',esc(LDR.q2Text()))}
  ${q2.me?row('me','ты',`<p>${esc(q2.me)}</p>`,'mine')+her:her.replace(/<div class="fine3">.*?<\/div>/,'')+`<label class="field area"><textarea id="q2I" maxlength="300" rows="3" placeholder="Твой ответ"></textarea></label><button class="btn dark" id="q2Ok">Ответить${q2.her?' и открыть':''}</button>`}`);
 const ok=$('#q2Ok');if(ok)ok.onclick=()=>{const v=$('#q2I').value.trim();if(!v){toast('Напиши пару слов');return}LDR.answerQ2(v);openQ2()}}

/* встреча */
function openMeet(){const m=S.ldr.meet||(CLOUD.couple()&&CLOUD.couple().meet)||'';
 sheet(`${H('встреча','Когда увидитесь?')}
  <label class="field"><span class="lbl">Дата</span><input id="meetD" type="date" value="${esc(m)}"></label><button class="btn dark" id="meetOk">Сохранить</button>${m?'<button class="btn ghost" id="meetDel">Убрать дату</button>':''}`);
 $('#meetOk').onclick=()=>{LDR.setMeet($('#meetD').value);closeSheet()};const dl=$('#meetDel');if(dl)dl.onclick=()=>{LDR.setMeet('');closeSheet()}}

/* искорки: сколько есть, за что дают, на что тратить */
function openCare(){const fi=MECH.streakInfo();const sp=MECH.info().spT;const c=S.mech&&S.mech.cloud;const her=c&&c.spHer!=null?c.spHer:null;
 const E=[['utensils','+2','Покормить или помыть'],['message-circle','+2','Записка, голос, фото'],['circle-help','+2','Ответ на вопрос дня'],['hand-heart','+1','Обнять, погладить'],['moon','+1','Уложить, разбудить'],['star','+3','Сбылась мечта']];
 sheet(`${H('искорки','Искорки ✦','Копятся за заботу о малыше, тратятся на вещи для него')}
  <div class="wal3"><div class="w-me">${av('me')}<small>у тебя</small><b>${sp}</b></div>${her!=null?`<div>${av('her')}<small>у ${esc(S.pair.pname?pnGen(S.pair.pname):Pg())}</small><b>${her}</b></div>`:''}</div>
  <div class="kk sec2">за что дают</div>
  <div class="earn">${E.map(([i,n,t])=>`<div><span>${ic(i,'sm')}</span><b>${n}</b><small>${t}</small></div>`).join('')}</div>
  <div class="frow">${ic('flame','sm')}<div><b>Огонёк ${fi.n}</b><small>День засчитан, когда позаботились оба. За серию — бонус до +5 ✦</small></div></div>
  <button class="btn dark" id="crGo">${ic('shirt')}Потратить в гардеробе</button>`);
 $('#crGo').onclick=()=>{closeSheet();tab('look')}}

/* цикл как во Flo: кольцо, одна кнопка, календарь, подсказка на сегодня */
let calM=null;
function openCycle(){const mine=g();const data=mine?null:CYC.herData();const i=mine?CYC.info():CYC.her();
 if(!mine&&!data){const h=CYC.her();sheet(`<div class="kk">цикл ${esc(pn())}</div>${h?`<div class="cyc1" style="--c:${CYC.PH[h.ph].c}"><span class="cdot2"></span><div><div class="h2">${esc(CYC.PH[h.ph].n)}</div><div class="c">сегодня</div></div></div><div class="ctip">${ic('lightbulb','sm')}<span>${esc(CYC.PH[h.ph].him)}</span></div>`:`<div class="h2">Пока скрыт</div><div class="sub">${esc(pn())} решает, что ты видишь</div>`}`);return}
 const now=new Date();if(!calM)calM=[now.getFullYear(),now.getMonth()];const p=i&&CYC.PH[i.ph];
 const mN=new Date(calM[0],calM[1],1).toLocaleDateString('ru-RU',{month:'long'})+(calM[0]!==now.getFullYear()?' '+calM[0]:'');
 const ctr=i?(i.late?`<small>задержка</small><b>${i.late}</b><em style="color:${p.c}">${i.late===1?'день':plural(i.late,'день','дня','дней')}</em>`
   :`<small>день цикла</small><b>${i.day}</b><em style="color:${p.c}">${esc(p.n)}</em>`):`<small>${mine?'отметь':'нет'}</small><b>—</b><em>${mine?'первый день месячных':'данных'}</em>`;
 const next=i?(i.late?'Отметь, когда начнутся':i.ph==='period'?`Месячные · ещё ~${Math.max(1,i.per-i.day+1)} ${plural(Math.max(1,i.per-i.day+1),'день','дня','дней')}`:`Месячные через ${i.inDays} ${plural(i.inDays,'день','дня','дней')} · ${CYC.fmt(i.next)}`):(mine?'Нажми кнопку или дату в календаре':'');
 sheet(`<div class="kk">${mine?'твой цикл':'цикл '+esc(pn())}</div>
  <div class="cring">${i?CYC.ring(i):'<svg viewBox="0 0 240 240" class="cyr2"><circle cx="120" cy="120" r="100" fill="none" stroke="#ECE9F2" stroke-width="18"/></svg>'}<div class="cc">${ctr}</div></div>
  <div class="cnext">${esc(next)}</div>
  ${mine?(i&&i.ph==='period'&&!i.late?`<button class="btn soft pill" id="cyEnd">Месячные закончились</button>`:`<button class="btn dark pill" id="cyNow">${ic('droplet','sm')}Начались сегодня</button>`):''}
  ${i&&!mine?`<div class="ctip" style="--c:${p.c}">${ic('lightbulb','sm')}<span>${esc(p.him)}</span></div>`:''}
  <div class="ccal"><div class="calh"><button id="cPrev">${ic('chevron-left')}</button><b>${mN}</b><button id="cNext">${ic('chevron-right')}</button></div>
   ${CYC.month(calM[0],calM[1],data,mine)}
   <div class="legend"><span><i class="per"></i>месячные</span><span><i class="pred"></i>прогноз</span><span><i class="fert"></i>фертильно</span><span><i class="ovu"></i>овуляция</span></div></div>
`);
 const nav=(d)=>{calM=d;const y=$('#uSheet .pn').scrollTop;openCycle();$('#uSheet .pn').scrollTop=y};
 $('#cPrev').onclick=()=>nav(calM[1]?[calM[0],calM[1]-1]:[calM[0]-1,11]);$('#cNext').onclick=()=>nav(calM[1]<11?[calM[0],calM[1]+1]:[calM[0]+1,0]);
 if(!mine)return;
 $$('#uSheet .cd').forEach(b=>b.onclick=()=>{if(CYC.toggleDay(b.dataset.d)){if(navigator.vibrate)navigator.vibrate(8);nav(calM)}else toast('Будущие дни отмечать нельзя')});
 const cn=$('#cyNow');if(cn)cn.onclick=()=>{CYC.started();if(navigator.vibrate)navigator.vibrate([10,30,10]);toast('Отмечено. Береги себя','#FF8AB8');nav(calM)};
 const ce=$('#cyEnd');if(ce)ce.onclick=()=>{CYC.ended();nav(calM)};
}

/* её шпаргалка: на бегу — у цветочного, в ювелирном. Живёт внутри её профиля */
function cheatHTML(){const c=D2.cards.her;const FS=fieldsFor('her');const gg=gOf('her');
 const qk=(QUICK[gg]||QUICK.f).filter(k=>c[k]&&FS.some(f=>f[0]===k));const rest=FS.filter(f=>!qk.includes(f[0])&&c[f[0]]);const n=FS.filter(f=>c[f[0]]).length;
 return`<div class="kk sec2">шпаргалка · ${n} из ${FS.length}</div>
  ${!n?`<div class="tip2 big">${ic('sparkles','sm')}<span>${esc(pn())} ещё ничего не рассказал${g()?'':'а'} о себе. ${esc(pet())} спросит ${Pg()} сам — или попроси в чате.</span></div>`:''}
  ${qk.length?`<div class="qg">${qk.map(k=>{const f=F.find(x=>x[0]===k);return`<button class="qt" data-v="${esc(c[k])}"><span class="ql">${ic(FI[k],'sm')}${f[1]}</span><b>${esc(c[k])}</b></button>`}).join('')}</div>`:''}
  ${FG.map(([gk,gn])=>{const rows=rest.filter(f=>f[3]===gk);if(!rows.length)return'';return`<div class="kk sec2">${gk==='hard'?(g()?'когда ему плохо':'когда ей плохо'):gn.toLowerCase()}</div><div class="kv">${rows.map(f=>`<div><span>${ic(FI[f[0]],'sm')}${f[1]}</span><b>${esc(c[f[0]])}</b></div>`).join('')}</div>`}).join('')}
  <div class="kk sec2">идея</div><div class="chips">${['Свидание','Подарок без повода','Вечер дома'].map(x=>`<button>${x}</button>`).join('')}</div><div class="ans" id="uAns"></div>`}
function cheatBind(){$$('#uSheet .qt').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.v);toast('Скопировано')}catch(e){}b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),500)});
 $$('#uSheet .chips button').forEach(b=>b.onclick=()=>{$('#uAns').innerHTML=ideas(b.textContent).map((it,i)=>`<div class="idea" style="animation-delay:${i*.12}s">${it.t}${it.src?`<br><span class="src">${it.src}</span>`:''}</div>`).join('')})}
function openHer(){openHerNow(true)}

/* обо мне: аватар + разделы */
function openMe(){const c=D2.cards.me;const FS=fieldsFor('me');const mt=LDR.moodToday();const mo=mt.me&&LDR.MOODS.find(m=>m[0]===mt.me);const a=S.me.g==='f'?'а':'';
 const gs=GEO.state(),ps=PERM.pushState();const ci=g()?CYC.info():null;const linked=S.pair.linked;
 const now=[['mood','smile','Настроение',mo?mo[1].replace('{a}',a):'отметить',!mo],g()?['cyc','droplet','Цикл',ci?(ci.late?`задержка ${ci.late} дн.`:`день ${ci.day} · ${CYC.PH[ci.ph].n.toLowerCase()}`):'отметить',!ci]:null,
  linked?['loc','map-pin','Локация',MYLOC[gs][0],gs!=='on']:null,CLOUD.on?['push','bell','Уведомления',PERM.PUSHT[ps][0],ps!=='on']:null].filter(Boolean);
 sheet(`<div class="hn"><button class="avup" id="avUp">${av('me','xl')}<span>${ic('camera','sm')}</span></button><div class="h2">${esc(S.me.name||'Я')}</div><div class="c">${linked?`так тебя видит ${esc(pn())}`:'это увидит половинка'}</div></div>
  <div class="kk sec2">сейчас</div>
  <div class="lst nowl">${now.map(([k,i,t,v,w])=>`<button data-now="${k}"><i>${ic(i,'sm')}</i><span>${t}</span><em class="${w?'warn':''}">${esc(v)}</em>${ic('chevron-right','sm')}</button>`).join('')}</div>
  <div class="kk sec2">о себе · ${FS.filter(f=>c[f[0]]).length} из ${FS.length}</div>
  <div class="lst grp">${FG.map(([gk,gn])=>{const rows=FS.filter(f=>f[3]===gk);const n=rows.filter(f=>c[f[0]]).length;return`<button data-g="${gk}"><i>${ic(GI[gk],'sm')}</i><span>${gn}</span><em>${n?`${n}/${rows.length}`:'пусто'}</em>${ic('chevron-right','sm')}</button>`}).join('')}</div>`);
 $$('#uSheet .grp button').forEach(b=>b.onclick=()=>openCard('me',b.dataset.g));
 $$('#uSheet [data-now]').forEach(b=>b.onclick=()=>({mood:openMood,cyc:openCycle,loc:openLoc,push:()=>PERM.openPush()}[b.dataset.now])());
 $('#avUp').onclick=()=>{const inp=$('#upAva');inp.onchange=async()=>{const f=inp.files[0];inp.value='';if(!f)return;
  let img;try{img=await loadImg(f)}catch(e){toast('Это фото не открывается — попробуй другое');CLOUD.reportErr('ava',e);return}
  cropAva(img,async out=>{c.ava=out.thumb;sv();openMe();toast('Сохраняем фото…');
   try{const path=await CLOUD.uploadAva(out.blob,c.avaFile);if(path)c.avaFile=path;else c.avaBig=out.big;sv();await CLOUD.saveCard(c);toast('Фото обновлено')}
   catch(e){toast('Фото не сохранилось — проверь интернет');CLOUD.reportErr('ava-save',e)}})};inp.click()}
 if(c.ava){const v=document.createElement('button');v.className='btn ghost';v.textContent='Посмотреть фото';v.onclick=()=>viewAva('me');$('#uSheet .hn').appendChild(v)}}
/* фото → картинка (HEIC с iPhone тоже), не больше 2048 px */
async function loadImg(f){let bmp;try{bmp=await createImageBitmap(f)}catch(e){bmp=await new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>rej(new Error('img'));im.src=URL.createObjectURL(f)})}
 const k=Math.min(1,2048/Math.max(bmp.width,bmp.height));const cv=document.createElement('canvas');cv.width=Math.round(bmp.width*k);cv.height=Math.round(bmp.height*k);cv.getContext('2d').drawImage(bmp,0,0,cv.width,cv.height);return cv}
/* кадрирование: круг, палец двигает, щипок и ползунок — масштаб. Выход: 512 px + превью 256 px */
function cropAva(cv,done){const W=cv.width,H=cv.height;
 sheet(`<div class="kk">фото профиля</div><div class="crop" id="cr"><img id="crI" alt="" draggable="false"><i class="crm"></i></div>
  <input type="range" class="crz" id="crZ" min="1" max="4" step="0.01" value="1">
  <div class="row2"><button class="btn ghost" id="crNo">Отмена</button><button class="btn dark" id="crOk">Готово</button></div>`);
 const box=$('#cr'),im=$('#crI'),z=$('#crZ');im.src=cv.toDataURL('image/jpeg',.9);
 const B=()=>box.clientWidth;let k=1,tx=0,ty=0;
 const base=()=>B()/Math.min(W,H);
 const clamp=()=>{const sw=W*base()*k,sh=H*base()*k,b=B();tx=Math.max(-(sw-b)/2,Math.min((sw-b)/2,tx));ty=Math.max(-(sh-b)/2,Math.min((sh-b)/2,ty))};
 const draw=()=>{clamp();im.style.width=W*base()*k+'px';im.style.transform=`translate(calc(-50% + ${tx}px),calc(-50% + ${ty}px))`;z.value=k};
 const P=new Map();let st=null;
 box.onpointerdown=e=>{box.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY});const ps=[...P.values()];st={k,tx,ty,x:ps[0].x,y:ps[0].y,d:ps.length>1?Math.hypot(ps[0].x-ps[1].x,ps[0].y-ps[1].y):0}};
 box.onpointermove=e=>{if(!P.has(e.pointerId)||!st)return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});const ps=[...P.values()];
  if(ps.length>1&&st.d){k=Math.max(1,Math.min(4,st.k*Math.hypot(ps[0].x-ps[1].x,ps[0].y-ps[1].y)/st.d))}else{tx=st.tx+ps[0].x-st.x;ty=st.ty+ps[0].y-st.y}draw()};
 const up=e=>{P.delete(e.pointerId);const ps=[...P.values()];st=ps.length?{k,tx,ty,x:ps[0].x,y:ps[0].y,d:0}:null};box.onpointerup=up;box.onpointercancel=up;
 z.oninput=()=>{k=+z.value;draw()};requestAnimationFrame(draw);
 $('#crNo').onclick=openMe;
 $('#crOk').onclick=async()=>{const b=B(),S=512/b,sw=W*base()*k,sh=H*base()*k;const o=document.createElement('canvas');o.width=o.height=512;const g2=o.getContext('2d');
  g2.drawImage(cv,(b/2+tx-sw/2)*S,(b/2+ty-sh/2)*S,sw*S,sh*S);
  const t=document.createElement('canvas');t.width=t.height=256;t.getContext('2d').drawImage(o,0,0,256,256);
  const blob=await new Promise(r=>o.toBlob(r,'image/jpeg',.86));done({blob,big:o.toDataURL('image/jpeg',.8),thumb:t.toDataURL('image/jpeg',.82)})}}
/* посмотреть фото профиля крупно */
function viewAva(w){const c=D2.cards[w]||{};if(!c.ava){if(w==='her')toast(`${pn()} ещё не поставил${g()?'':'а'} фото`);return}
 MEDIA.showImage(c.avaFile?CLOUD.fileBlob(c.avaFile):(c.avaBig||c.ava),c.ava)}
async function square(f,n){let img;try{img=await createImageBitmap(f)}catch(e){img=await new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>rej(new Error('img'));im.src=URL.createObjectURL(f)})}
 const w=img.width,h=img.height;const k=document.createElement('canvas');k.width=k.height=n;const s=n/Math.min(w,h);
 k.getContext('2d').drawImage(img,(n-w*s)/2,(n-h*s)/2,w*s,h*s);return k.toDataURL('image/jpeg',.8)}
function openCard(w,grp){const c=D2.cards[w];const rows=fieldsFor(w).filter(f=>!grp||f[3]===grp);const gname=(FG.find(x=>x[0]===grp)||[0,''])[1];
 sheet(`${H('о себе',gname)}
  <div class="ff">${rows.map(f=>f[0]==='love'?`<div class="w2"><div class="lbl2">${f[1]}</div><div class="lv">${LOVE.map(x=>`<button data-l="${x}" class="${(c.love||'').split(', ').includes(x)?'on':''}">${x}</button>`).join('')}</div></div>`
   :`<label class="field ${f[4]?'w2':''}"><span class="lbl">${f[1]}</span><input data-k="${f[0]}" value="${esc(c[f[0]])}" maxlength="80" placeholder="${f[2]}"></label>`).join('')}</div>
  <button class="btn dark" id="uCardOk">Сохранить</button>`);
 $$('#uSheet .lv button').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
 $('#uCardOk').onclick=()=>{$$('#uSheet input[data-k]').forEach(i=>c[i.dataset.k]=i.value.trim());if($('#uSheet .lv'))c.love=$$('#uSheet .lv button.on').map(b=>b.dataset.l).join(', ');
  sv();CLOUD.saveCard(c);MECH.on('answer');openMe()}}

/* моменты: галерея ваших фото */
function openMoments(){const ph=window.__photos||[];
 sheet(`${H('моменты','Ваши фото')}
  <div class="gal">${ph.map((p,k)=>`<button data-i="${k}"><span style="background-image:url(${p.body&&p.body.thumb||''})"></span><img alt=""><small>${p.who==='me'?'ты':esc(pn())}</small></button>`).join('')||`<div class="c" style="grid-column:1/-1;padding:20px 0;text-align:center">Фото пока нет</div>`}</div>
  <button class="btn dark" id="momAdd">${ic('image-plus')}Отправить фото</button>`);
 $$('#uSheet .gal button').forEach(b=>{const it=ph[+b.dataset.i];b.onclick=()=>MEDIA.gallery(ph,+b.dataset.i,{cache:phCache,cap:i=>`${i.who==='me'?'Ты':esc(pn())} · ${when(i.ts)}`});lazyPhoto(it,b.querySelector('img'))});$('#momAdd').onclick=pickPhoto}

/* мечты */
function openDreams(){
 sheet(`${H('мечты','Что сделать вместе')}
  <div class="inp"><input id="drI" maxlength="60" placeholder="Например: рассвет на крыше"><button class="arr" id="drGo">${ic('plus')}</button></div>
  <div id="drL">${D2.dreams.map(d=>`<div class="dr ${d.done?'done':''}" data-id="${d.id}"><button class="ck">${ic('check')}</button><div class="tx">${esc(d.t)}${d.done?`<small>сбылось ${fmt(new Date(d.date||Date.now()))}</small>`:''}</div><button class="x">${ic('x','sm')}</button></div>`).join('')||'<div class="c" style="padding:14px 0">Пока пусто — добавьте первую</div>'}</div>`);
 const add=async()=>{const v=$('#drI').value.trim();if(!v)return;const d={id:Date.now(),t:v,done:false};D2.dreams.unshift(d);sv();openDreams();setTimeout(()=>$('#drI')&&$('#drI').focus(),50);if(CLOUD.ready()){const id=await CLOUD.addDream(v);if(id){d.id=id;sv()}}};
 $('#drGo').onclick=add;$('#drI').onkeydown=e=>{if(e.key==='Enter')add()};
 $$('#drL .dr').forEach(r=>{const d=D2.dreams.find(x=>String(x.id)===r.dataset.id);if(!d)return;
  r.querySelector('.ck').onclick=()=>{d.done=!d.done;d.date=Date.now();sv();CLOUD.updDream(d);if(d.done){MECH.on('dream');toast('Сбылось','#FFB547')}openDreams()};
  r.querySelector('.x').onclick=()=>{D2.dreams=D2.dreams.filter(x=>x!==d);sv();CLOUD.delDream(d.id);openDreams()}})}
let dsT=0;function syncDreams(force){if(!CLOUD.ready()||(!force&&Date.now()-dsT<15000))return;dsT=Date.now();
 CLOUD.listDreams().then(l=>{if(!l)return;if(JSON.stringify(l)===JSON.stringify(D2.dreams))return;D2.dreams=l;sv();if(window.TAB==='us')render()})}

/* даты */
function openDates(){const dn=daysTogether(),A=anniv(),X=MECH.info(),hb=D2.cards.her.bday;
 sheet(`${H('даты',`${dn} ${plural(dn,'день','дня','дней')} вместе`)}
  <label class="field"><span class="lbl">Вместе с</span><input type="date" id="uSince" value="${esc(S.pair.since||'')}"></label>
  <div class="kv"><div><span>${ic('calendar-heart','sm')}Годовщина</span><b>через ${A.days} ${plural(A.days,'день','дня','дней')}</b></div>
  ${S.pair.linked?`<div><span>${ic('cake','sm')}День рождения ${esc(S.pair.pname?pnGen(S.pair.pname):Pg())}</span><b>${esc(hb||'—')}</b></div>`:''}
  <div><span>${ic('sparkles','sm')}${esc(pet())} растёт</span><b>${X.name} · ${Math.round(X.k*100)}%</b></div></div>`);
 const si=$('#uSince');si.onchange=()=>{S.pair.since=si.value;save();CLOUD.setSince(si.value)}}

/* мир: одна кнопка. Нажали оба — малыш обнимает */
function openPeace(){const p=S.ldr.peace||{};const fight=LDR.fighting();const mine=fight&&p.me&&!p.her,hers=fight&&p.her&&!p.me;const done=p.done&&Date.now()-p.done<864e5;
 sheet(`<div class="pz">${av('pair','xl')}</div>${H('мир',done?'Мир. Вы молодцы':hers?`${esc(pn())} хочет мириться`:mine?'Ты сделал'+(g()?'а':'')+' шаг':'Поссорились?',
  done?`${esc(pet())} обнял вас обоих`:hers?'Нажми — и всё, мир':mine?`${esc(pn())} увидит. Когда нажмёт, ${esc(pet())} обнимет вас`:`Нажми — ${esc(pn())} увидит, что ты хочешь мириться. Когда нажмёте оба, ${esc(pet())} вас обнимет`)}
  ${done||mine?'':`<button class="btn dark pill" id="pzOk">${hers?'Мир':'Хочу мириться'}</button>`}
`);
 const b=$('#pzOk');if(b)b.onclick=()=>{LDR.peace();if(navigator.vibrate)navigator.vibrate([20,40,20]);openPeace()}}

/* ---------- локация: понятные состояния ---------- */
const MYLOC={off:['Выключена','Половинка не видит, где ты'],search:['Ищем тебя…','Обычно до 20 секунд'],denied:['Нет доступа','Запрещено в настройках телефона'],weak:['Не находит место','Выйди ближе к окну или включи Wi‑Fi'],on:['Работает','']};
function herLoc(v){const n=esc(pn());return v.pState==='on'?`обновлено ${v.pAgo}`:v.pState==='old'?`давно: ${v.pAgo}`:v.pState==='denied'?`у ${g()?'него':'неё'} запрещено в телефоне`:v.pState==='off'?'выключил'+(g()?'':'а'):'ещё не включал'+(g()?'':'а')}
function locLine(v){if(v.state==='denied')return'у тебя нет доступа — нажми';if(v.state==='off')return'включи, чтобы видеть';if(v.pState==='on')return'обновлено '+v.pAgo;return`${esc(pn())}: ${herLoc(v)}`}
function locOpen(){return !!document.querySelector('#uSheet.on #locS')}
/* моя локация: что сейчас и что нажать */
function openLoc(){const st=GEO.state();const v=GEO.view();const [t1,t2]=MYLOC[st];const ios=PERM.isIOS,app=PERM.standalone();
 const steps=ios?`<ol class="steps"><li>Открой <strong>Настройки</strong> iPhone</li><li><strong>Конфиденциальность и безопасность</strong> → <strong>Службы геолокации</strong> — включи сверху</li><li>Ниже найди <strong>«Сайты Safari»</strong> → <strong>«При использовании»</strong> и включи <strong>«Точная геопозиция»</strong></li><li>Вернись сюда и нажми «Проверить»</li></ol><div class="fine3">Не помогло? Настройки → Приложения → Safari → «Местоположение» → «Спрашивать». Потом «Проверить» и нажми «Разрешить».</div>`
  :`<ol class="steps"><li>Нажми на замок слева от адреса сайта</li><li><strong>Разрешения</strong> → <strong>Местоположение</strong> → <strong>Разрешить</strong></li><li>Вернись сюда и нажми «Проверить»</li></ol>`;
 sheet(`<div class="kk">твоя локация</div><div id="locS" class="locst ${st}"><span class="ld"></span><div><div class="h2">${t1}</div><div class="c">${st==='on'?'обновлено '+v.meAgo+' · видно '+(g()?'ему':'ей'):t2}</div></div></div>
  ${st==='denied'?steps:''}
  ${st==='off'?`<button class="btn dark" id="lcOn">${ic('map-pin','sm')}Включить</button>`:st==='denied'?`<button class="btn dark" id="lcRe">Проверить</button>`:st==='weak'?`<button class="btn dark" id="lcRe">Попробовать ещё раз</button>`:''}
  ${st==='on'&&v.meAcc>1500?`<div class="tip2 big">${ic('map-pin','sm')}<span>Место примерное (±${Math.round(v.meAcc/1000)} км). ${ios?'Настройки → Конфиденциальность → Службы геолокации → Сайты Safari → включи «Точная геопозиция»':'Включи точное местоположение в настройках телефона'}</span></div>`:''}
  ${LDR.locAsked()&&st!=='on'?`<div class="tip2 big">${ic('map-pin','sm')}<span>${esc(pn())} просит включить локацию</span></div>`:''}
  <div class="fine3">Место обновляется, пока приложение открыто</div>
  ${st!=='off'?'<button class="btn ghost" id="lcOff">Выключить</button>':''}`);
 const on=$('#lcOn'),re=$('#lcRe'),off=$('#lcOff');
 if(on)on.onclick=()=>{GEO.request();openLoc()};if(re)re.onclick=()=>{GEO.request();openLoc()};if(off)off.onclick=async()=>{await GEO.setMode('off');openLoc()};
 if(st==='search'){clearTimeout(openLoc.t);openLoc.t=setTimeout(()=>{if(locOpen()&&GEO.state()==='search')openLoc()},21000)}}
/* попросить половинку */
function askLoc(){if(LDR.askLoc())toast(`Попросили ${S.pair.pname?pnDat(S.pair.pname):Pd()} включить локацию`);else toast('Уже попросили — ждём')}
const pnDat=n=>{n=String(n).trim();if(/[ая]$/i.test(n))return n.slice(0,-1)+(/я$/i.test(n)?'е':'е');if(/[бвгдзклмнпрстфхжшчщц]$/i.test(n))return n+'у';if(/й$/i.test(n))return n.slice(0,-1)+'ю';return n};
/* карта: точное место обоих. Открыта — сама обновляется, когда приходит место */
function openMap(keep){if(keep!==true)MAPV=null;const v=GEO.view();const st=v.state;
 const has=v.me||v.herP;
 sheet(`<div class="kk">карта</div><div class="mapw" id="mapW">${has?'':`<div class="c mapmsg">${st==='off'?'Включи локацию, чтобы видеть вас на карте':st==='denied'?'Нет доступа к месту — нажми «Включить» ниже':st==='weak'?'Не получается найти место':'Ищем…'}</div>`}</div>
  <div class="kv">${v.dist?`<div><span>${ic('navigation','sm')}Между вами</span><b>${v.dist}</b></div>`:''}
   <div><span>${av('her')}${esc(pn())}</span><b>${herLoc(v)}</b></div>
   <button class="kvb" id="mMe"><span>${av('me')}Ты</span><b class="${st==='on'?'':'warn'}">${st==='on'?'обновлено '+v.meAgo:MYLOC[st][0]}</b>${ic('chevron-right','sm')}</button></div>
  ${v.pState!=='on'?`<button class="btn soft" id="mAsk">${ic('map-pin','sm')}Попросить ${S.pair.pname?esc(pnDat(S.pair.pname)):Pd()} включить</button>`:''}
  ${st==='off'||st==='denied'||st==='weak'?`<button class="btn dark" id="mOn">${st==='off'?'Включить мою локацию':'Разобраться с доступом'}</button>`:''}`);
 $('#mMe').onclick=openLoc;const ak=$('#mAsk');if(ak)ak.onclick=askLoc;const mo=$('#mOn');if(mo)mo.onclick=()=>{if(st==='off'){GEO.request();openMap(true)}else openLoc()};
 if(has)drawMap($('#mapW'),v)}
function mapOpen(){return !!document.querySelector('#uSheet.on #mapW')}
/* карта: двигается пальцем, щипок и двойной тап — приблизить, кнопки «к ней», «ко мне», +/− */
let MAPV=null;   // {cx,cy,z} — центр в долях мира и масштаб; живёт, пока открыт шит
const MX=lng=>(lng+180)/360,MY=lat=>{const s=Math.sin(lat*Math.PI/180);return .5-Math.log((1+s)/(1-s))/(4*Math.PI)};
function drawMap(box,v){const pts=[v.meP&&{p:v.meP,w:'me'},v.herP&&{p:v.herP,w:'her'}].filter(Boolean);
 if(!pts.length){box.innerHTML=`<div class="c mapmsg">Ищем вас на карте…</div>`;return}
 const W=box.clientWidth||340,Hh=box.clientHeight||300;
 if(!MAPV){const xs=pts.map(o=>MX(o.p.lng)),ys=pts.map(o=>MY(o.p.lat));let z=14;
  if(pts.length>1){const dx=Math.max(...xs)-Math.min(...xs),dy=Math.max(...ys)-Math.min(...ys);z=Math.floor(Math.log2(Math.min((W-90)/(256*Math.max(dx,1e-9)),(Hh-90)/(256*Math.max(dy,1e-9)))))}
  MAPV={cx:(Math.min(...xs)+Math.max(...xs))/2,cy:(Math.min(...ys)+Math.max(...ys))/2,z:Math.max(1,Math.min(17,z))}}
 box.innerHTML=`<div class="mapl"></div><div class="mctl"><button data-z="1">${ic('plus')}</button><button data-z="-1">${ic('minus')}</button></div>
  <div class="mgo">${v.herP?`<button data-go="her">${av('her')}<span>${esc(pn())}</span></button>`:''}${v.meP?`<button data-go="me">${av('me')}<span>Я</span></button>`:''}</div><span class="attr">© OpenStreetMap</span>`;
 const L=box.querySelector('.mapl');
 const paint=()=>{const {z}=MAPV;const hd=(window.devicePixelRatio||1)>=1.5&&z<19;const tz=hd?z+1:z,T=hd?128:256;   // чёткость на ретине
  const N=Math.pow(2,tz),x0=MAPV.cx*N*T-W/2,y0=MAPV.cy*N*T-Hh/2;let h='';
  for(let tx=Math.floor(x0/T);tx<=Math.floor((x0+W)/T);tx++)for(let ty=Math.floor(y0/T);ty<=Math.floor((y0+Hh)/T);ty++){if(ty<0||ty>=N)continue;const wx=((tx%N)+N)%N;
   h+=`<img src="https://tile.openstreetmap.org/${tz}/${wx}/${ty}.png" style="left:${tx*T-x0}px;top:${ty*T-y0}px;width:${T}px;height:${T}px" alt="" draggable="false">`}
  h+=pts.map(o=>`<span class="pin ${o.w}" style="left:${MX(o.p.lng)*N*T-x0}px;top:${MY(o.p.lat)*N*T-y0}px">${av(o.w)}<em>${o.w==='me'?'Я':esc(pn())}</em></span>`).join('');L.innerHTML=h;L.style.transform='';L.querySelectorAll('img').forEach(i=>i.onerror=()=>{i.style.visibility='hidden'})};
 const zoomAt=(dz,fx,fy)=>{const nz=Math.max(1,Math.min(18,MAPV.z+dz));if(nz===MAPV.z)return;const N=Math.pow(2,MAPV.z)*256;
  // точка под пальцем остаётся на месте
  const wx=MAPV.cx+(fx-W/2)/N,wy=MAPV.cy+(fy-Hh/2)/N;const k=Math.pow(2,nz-MAPV.z);MAPV.cx=wx-(wx-MAPV.cx)/k;MAPV.cy=wy-(wy-MAPV.cy)/k;MAPV.z=nz;paint()};
 paint();
 box.querySelectorAll('[data-z]').forEach(b=>b.onclick=e=>{e.stopPropagation();zoomAt(+b.dataset.z,W/2,Hh/2)});
 box.querySelectorAll('[data-go]').forEach(b=>b.onclick=e=>{e.stopPropagation();const o=pts.find(q=>q.w===b.dataset.go);MAPV.cx=MX(o.p.lng);MAPV.cy=MY(o.p.lat);MAPV.z=Math.max(MAPV.z,15);paint()});
 // жесты: один палец — двигать, два — щипок
 const P=new Map();let start=null,lastTap=0;
 box.onpointerdown=e=>{if(e.target.closest('button'))return;box.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY});
  const r=box.getBoundingClientRect();
  if(P.size===1){const now=Date.now();if(now-lastTap<300){zoomAt(1,e.clientX-r.left,e.clientY-r.top);lastTap=0;return}lastTap=now}
  const ps=[...P.values()];start={cx:MAPV.cx,cy:MAPV.cy,x:ps.reduce((a,p)=>a+p.x,0)/ps.length,y:ps.reduce((a,p)=>a+p.y,0)/ps.length,d:ps.length>1?Math.hypot(ps[0].x-ps[1].x,ps[0].y-ps[1].y):0,scale:1}};
 box.onpointermove=e=>{if(!P.has(e.pointerId)||!start)return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});const ps=[...P.values()];
  const mx=ps.reduce((a,p)=>a+p.x,0)/ps.length,my=ps.reduce((a,p)=>a+p.y,0)/ps.length;const N=Math.pow(2,MAPV.z)*256;
  if(ps.length>1&&start.d){const sc=Math.hypot(ps[0].x-ps[1].x,ps[0].y-ps[1].y)/start.d;start.scale=sc;L.style.transform=`scale(${sc})`;L.style.transformOrigin=`${W/2}px ${Hh/2}px`;return}
  MAPV.cx=start.cx-(mx-start.x)/N;MAPV.cy=Math.max(0,Math.min(1,start.cy-(my-start.y)/N));L.style.transform=`translate(${mx-start.x}px,${my-start.y}px)`};
 const up=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(!start)return;
  if(start.scale!==1&&start.d){const dz=Math.round(Math.log2(start.scale));start=null;L.style.transform='';if(dz)zoomAt(dz,W/2,Hh/2);else paint();return}
  if(!P.size){start=null;paint()}};
 box.onpointerup=up;box.onpointercancel=up;
 box.onwheel=e=>{e.preventDefault();const r=box.getBoundingClientRect();zoomAt(e.deltaY<0?1:-1,e.clientX-r.left,e.clientY-r.top)}}

/* настройки */
function openSettings(){const linked=S.pair.linked;
 sheet(`${H('настройки','Настройки')}
  <div class="kk sec2">уведомления от малыша</div>
  ${[['need','Голодный или испачкался'],['fire','Огонёк под угрозой'],['partner',`${Pn()} позаботил${g()?'ся':'ась'}`],['notes','Сообщения'],['ritual','Доброе утро и ночи']].map(([k,n])=>`<button class="tg ${S.push[k]?'on':''}" data-k="${k}"><span>${n}</span><i></i></button>`).join('')}
  ${g()?`<div class="kk sec2">цикл · что видит ${P()}</div>
  <div class="segx" id="shSeg">${[['full','Всё'],['phase','Только фазу'],['none','Ничего']].map(([k,n])=>`<button data-s="${k}" class="${CYC.C.share===k?'on':''}">${n}</button>`).join('')}</div>
  ${!(CYC.info()&&CYC.info().auto)?`<div class="row2"><label class="field"><span class="lbl">Цикл, дней</span><input id="cyL" inputmode="numeric" value="${CYC.C.len}"></label><label class="field"><span class="lbl">Месячные, дней</span><input id="cyP" inputmode="numeric" value="${CYC.C.per}"></label></div>`:''}`:''}
  ${CLOUD.on&&linked?`<div class="kk sec2">приватность</div><button class="tg ${S.seenOff?'':'on'}" id="sSeen"><span>Показывать, когда я в сети</span><i></i></button><div class="fine3">Выключишь — ${esc(pn())} не увидит, когда ты заходил${S.me.g==='f'?'а':''}, а ты не увидишь ${Pg()}</div>`:''}
  <div class="lst">
   <button id="sLoc"><i>${ic('map-pin','sm')}</i><span>Локация</span><em class="${GEO.state()==='on'?'':'warn'}">${MYLOC[GEO.state()][0]}</em>${ic('chevron-right','sm')}</button>
   ${CLOUD.on?`<button id="sPush"><i>${ic('bell','sm')}</i><span>Уведомления</span><em class="${PERM.pushState()==='on'?'':'warn'}">${PERM.PUSHT[PERM.pushState()][0]}</em>${ic('chevron-right','sm')}</button>`:''}
   <a class="lnk" href="legal.html" target="_blank"><i>${ic('file-text','sm')}</i><span>Правила и конфиденциальность</span>${ic('chevron-right','sm')}</a>
   <button id="sTour"><i>${ic('circle-help','sm')}</i><span>Показать обучение</span>${ic('chevron-right','sm')}</button>
   ${linked?`<button id="sInv"><i>${ic('qr-code','sm')}</i><span>Код пары</span>${ic('chevron-right','sm')}</button>`:''}
   ${S.pet.final?`<button id="sRen"><i>${ic('pencil','sm')}</i><span>Переименовать малыша</span>${ic('chevron-right','sm')}</button>`:''}
   ${linked?`<button id="sLeave" class="red"><i>${ic('x','sm')}</i><span>Разорвать пару</span></button>`:''}
   ${CLOUD.on?`<button id="sOut"><i>${ic('log-out','sm')}</i><span>Выйти</span></button><button id="sDel" class="red"><i>${ic('trash-2','sm')}</i><span>Удалить аккаунт и все данные</span></button>`:`<button id="sReset" class="red"><i>${ic('trash-2','sm')}</i><span>Начать заново · демо</span></button>`}
  </div>`);
 $$('#uSheet .tg[data-k]').forEach(b=>b.onclick=()=>{S.push[b.dataset.k]=S.push[b.dataset.k]?0:1;save();b.classList.toggle('on');CLOUD.savePushPrefs()});
 $$('#shSeg button').forEach(b=>b.onclick=()=>{CYC.setCfg({share:b.dataset.s});$$('#shSeg button').forEach(x=>x.classList.toggle('on',x===b))});
 {const cl=$('#cyL'),cp=$('#cyP');if(cl){const sv2=()=>CYC.setCfg({len:Math.min(45,Math.max(20,+cl.value||28)),per:Math.min(10,Math.max(2,+cp.value||5))});cl.onchange=sv2;cp.onchange=sv2}}
 const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
 on('#sLoc',openLoc);on('#sSeen',()=>{CLOUD.setSeenOff(!S.seenOff);$('#sSeen').classList.toggle('on',!S.seenOff)});on('#sPush',()=>PERM.openPush());on('#sTour',()=>{closeSheet();tab('home');setTimeout(()=>TOUR.start(true),400)});
 on('#sInv',openInvite);on('#sRen',()=>{sheet(`${H('имя малыша','Новое имя',linked?`${esc(pn())} увидит и предложит своё или согласится`:'')}<label class="field"><input id="rnI" maxlength="14" placeholder="${esc(S.pet.name||'')}"></label><button class="btn dark" id="rnOk">Предложить</button>`);
  $('#rnOk').onclick=()=>{const v=$('#rnI').value.trim();if(!v)return;NAME.propose(v);closeSheet()}});
 const confirm2=(id,title,sub,btn,fn)=>on(id,()=>{sheet(`${H('осторожно',title,sub)}<button class="btn dark" id="cfOk" style="background:#D9344F">${btn}</button><button class="btn ghost" id="cfNo">Отмена</button>`);
  $('#cfNo').onclick=closeSheet;$('#cfOk').onclick=async()=>{const b=$('#cfOk');b.disabled=true;b.textContent='Секунду…';try{await fn()}catch(e){b.disabled=false;b.textContent=btn;toast('Не получилось: '+String(e&&e.message||e).slice(0,80))}}});
 confirm2('#sLeave','Разорвать пару?',`${esc(pet())} исчезнет у вас обоих вместе с чатом, фото и мечтами. Каждый начнёт заново. Отменить нельзя.`,'Разорвать',async()=>{
  if(CLOUD.on){D2.dreams=[];D2.cards.her={};sv();await CLOUD.leaveCouple()}else{S.pair={code:S.pair.code,linked:false,since:''};S.pet={name:'',born:0};S.egg={me:0,her:0};S.ans={};D2.dreams=[];D2.cards.her={};sv();save();location.reload()}});
 confirm2('#sOut','Выйти?','Войти снова можно по почте. Ключ пары останется у половинки — попросишь ссылку.','Выйти',async()=>{await CLOUD.signOut();hardReset()});
 confirm2('#sDel','Удалить аккаунт?','Сотрём тебя, пару, чат, фото, мечты и карточки — у обоих. Отменить нельзя.','Удалить навсегда',async()=>{await CLOUD.deleteMe();hardReset()});
 confirm2('#sReset','Начать заново?','Демо-данные на этом телефоне сотрутся.','Стереть',async()=>hardReset())}

/* ---------- пригласить / войти по приглашению ---------- */
async function openInvite(){const pw=Pg();
 if(!CLOUD.on){sheet(`${H('пара',S.pair.linked?'Вы соединены':'Позови '+pw)}
  <div class="code"><div><div class="k">Твой код</div><div class="v">${S.pair.code}</div></div><button class="cp" id="uCp">${ic('share-2','sm')}</button></div>
  ${S.pair.linked?'':`<button class="btn dark" id="uDemoL">Соединить с демо-половинкой</button>`}`);
  $('#uCp').onclick=()=>shareText(`Давай растить малыша вместе в SofLuv. Мой код: ${S.pair.code}`);const dl=$('#uDemoL');if(dl)dl.onclick=()=>{closeSheet();demoLink()};return}
 sheet(`${H('пара',S.pair.linked?'Код пары':'Позови '+pw,S.pair.linked?'':`Отправь ссылку или покажи QR`)}
  <div class="qr" id="qr2">${SK(1,180)}</div>
  <button class="code" id="invCode"><div><div class="k">Код · скопировать</div><div class="v" id="invCv">…</div></div>${ic('copy','sm')}</button>
  <button class="btn dark" id="invSh">${ic('share-2')}Отправить ссылку</button>`);
 let cp=CLOUD.couple();if(!cp){try{await CLOUD.ensureCouple();cp=CLOUD.couple()}catch(e){$('#qr2').innerHTML=`<div class="c">Не получилось: ${esc(String(e&&e.message||e))}</div>`;return}}
 if(!cp){$('#qr2').innerHTML=`<div class="c">Пара не найдена. Закрой и открой приложение</div>`;return}
 const link=CLOUD.inviteLink(cp.code);
 try{const q=qrcode(0,'M');q.addData(link);q.make();$('#qr2').innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){$('#qr2').innerHTML=''}
 $('#invCv').textContent=cp.code.slice(0,4)+'-'+cp.code.slice(4);
 $('#invCode').onclick=async()=>{try{await navigator.clipboard.writeText(cp.code);toast('Код скопирован')}catch(e){}};
 $('#invSh').onclick=()=>shareText(`Давай растить малыша вместе в SofLuv: ${link}`,link)}
function openJoin(){if(!CLOUD.on)return openInvite();
 sheet(`${H('пара','Приглашение',`Код из 8 знаков или ссылка от половинки. Малыш станет общим — тем, что у ${g()?'него':'неё'}`)}
  <label class="field"><input id="jI" autocapitalize="characters" autocomplete="off" placeholder="ABCD-2345 или ссылка"></label><button class="btn dark" id="jGo">Соединить</button>`);
 $('#jGo').onclick=async()=>{const inv=CLOUD.parseInvite($('#jI').value);if(!inv){toast('Нужен код из 8 знаков, например ABCD-2345');return}const b=$('#jGo');b.disabled=true;b.textContent='Соединяем…';
  try{localStorage.setItem('sofluv-inv','#j='+inv.code+(inv.secret?'.'+inv.secret:''))}catch(e){}await CLOUD.ensureCouple();closeSheet();
  if(S.pair.linked){M.v0-=.6;impulse3(.5,.8);const st=nextStage();if(st!=='home'){tab('home');setStage(st)}else render()}else{b.disabled=false;b.textContent='Соединить'}}}
async function shareText(t,l){try{if(navigator.share)await navigator.share({text:t});else{await navigator.clipboard.writeText(l||t);toast('Скопировано')}}catch(e){}}
/* демо-половинка: чтобы было видно, как всё работает вдвоём */
function demoLink(){const f=S.me.g!=='f';const r=a=>a[Math.floor(Math.random()*a.length)];const els=['water','fire','air','earth'];
 S.pair.linked=true;S.pair.pg=f?'f':'m';S.pair.pname=S.pair.pname||(f?'Алина':'Даниил');S.pair.partner='LUV·DEMO';
 S.pair.ans={el:r(els.filter(x=>x!==S.ans.el)),anim:r(['cat','dog','bird','otter']),temp:r(['calm','lively']),elP:Math.random()<.6?S.ans.el:r(els),face:r([0,1,2])};
 const card=f?{bday:'14 апреля',city:'Москва',love:'Время вместе, Прикосновения',helps:'обнять и просто послушать',avoid:'не спорить, пока я злюсь',calm:'ванна и сериал',food:'том ям',sweet:'фисташковый макарон',drink:'раф на кокосовом',flowers:'пионы, не красные розы',perfume:'Molecule 01',game:'Sims 4',brand:'COS, Zara',music:'Земфира',movie:'Гордость и предубеждение',color:'лавандовый',wish:'плёночный фотик',trip:'Япония весной',ring:'16,5',shoes:'37',clothes:'S / 42',dislike:'орехи, громкие места'}
  :{bday:'2 ноября',city:'Алматы',love:'Слова, Время вместе',helps:'побыть одному, потом обнять',avoid:'не допрашивать',calm:'спортзал, музыка',food:'бургеры',sweet:'чизкейк',drink:'американо',car:'Porsche 911',team:'Реал Мадрид',game:'CS2',brand:'Nike, Stone Island',music:'Скриптонит',movie:'Интерстеллар',color:'чёрный',wish:'наушники AirPods Max',trip:'Токио',shoes:'43',clothes:'L / 50',dislike:'лук, опоздания'};
 setCard('her',card);save();M.v0-=.6;impulse3(.5,.8);
 LDR.incoming({type:'mood',v:r(['tired','great','sad','ok'])});LDR.incoming({type:'q2',a:f?'Проснуться у тебя и никуда не спешить':'Завтрак в постель и долгая прогулка',qid:0});
 if(f)CYC.incoming({type:'cycle',share:'phase',ph:r(['period','pms','foll']),d:CYC.tISO()});
 toast(`${pet()} взял частичку от ${S.pair.pname}`,css(LK.b));if(S.pet.prop&&S.pet.prop.me&&!S.pet.final)NAME.demoHer();render()}
function openSecret(){SEC.secret().then(s=>{sheet(`${H('безопасность','Секрет пары','Нужен, чтобы открыть чат на новом телефоне. Никому не показывай')}
 <div class="secret" id="secV">${s?'•••• •••• •••• •••• •••• •••• •••• ••••':'нет на этом телефоне'}</div>${s?'<button class="btn soft" id="secShow">Показать</button>':''}`);
 const sh=$('#secShow');if(sh)sh.onclick=()=>{$('#secV').textContent=SEC.fmtSecret(s);sh.remove()}})}

/* идеи из карточки */
function ideas(q){const h=D2.cards.her;const ep=S.ans.elP;const lq=q.toLowerCase();const r=[];
 const place={water:'набережную или крытый бассейн на закате',fire:'ужин при свечах на террасе',air:'смотровую площадку, где весь город',earth:'ботанический сад или тропу в горах'}[ep]||'новое место, где вы ещё не были';
 if(lq.includes('подар')){if(h.wish)r.push({t:`<b>${esc(h.wish)}</b> — ${P()} сам${g()?'':'а'} хотел${g()?'':'а'} это. Подари в обычный вторник`,src:'из шпаргалки'});
  if(h.flowers)r.push({t:`Букет: <b>${esc(h.flowers)}</b> — с запиской от малыша`,src:'из шпаргалки'});if(h.ring)r.push({t:`Тонкое кольцо, размер <b>${esc(h.ring)}</b>`,src:'из шпаргалки'})}
 else if(lq.includes('дом')){r.push({t:`Вечер со свечами, пледом и ${h.movie?`<b>${esc(h.movie)}</b>`:'фильмом'}`});if(h.food)r.push({t:`Приготовить вместе <b>${esc(h.food)}</b>`,src:'из шпаргалки'})}
 else{r.push({t:`Сходить на ${place}`,src:'по стихии'});if(h.food)r.push({t:`Закончить вечер там, где готовят <b>${esc(h.food)}</b>`,src:'из шпаргалки'})}
 if(h.dislike)r.push({t:`Помни: не любит <b>${esc(h.dislike)}</b>`,src:'важно'});
 const dr=D2.dreams.find(d=>!d.done);if(dr)r.push({t:`Или исполнить мечту: <b>${esc(dr.t)}</b>`,src:'из ваших мечт'});return r.slice(0,4)}

function reset(){D2={dreams:[],cards:{me:{},her:{}}};try{localStorage.removeItem(UK)}catch(e){}}
function setCard(w,c){const old=JSON.stringify(D2.cards[w]);D2.cards[w]=Object.assign({},c);sv();if(old!==JSON.stringify(D2.cards[w])&&window.TAB==='us')render()}
function answer(k,v){D2.cards.me[k]=v;sv();CLOUD.saveCard(D2.cards.me)}
return{chatReload:()=>chatLoad(),goChat,noteUpd,noteDel,presence,sheetOpen:()=>$('#uSheet').classList.contains('on'),openSettings,render,reset,sheet,close:closeSheet,go,cards:()=>D2.cards,setCard,answer,fields:()=>fieldsFor('me'),demoLink,openInvite,openJoin,openMood,syncDreams,
 openLoc,locOpen,mapOpen,pickPhoto,openHer,openHerNow,openQ2,openPeace,openChat,openCare,openMap,unread,chatOpen,chatAdd,refreshFeed};})();
window.US=US;

/* обновления: новая версия ставится сама. Ничего не пишешь и не записываешь — тихо перезапускаемся, иначе — при следующем открытии */
if('serviceWorker' in navigator&&location.protocol==='https:'){navigator.serviceWorker.register('sw.js').then(r=>{setInterval(()=>r.update().catch(()=>{}),30*6e4);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')r.update().catch(()=>{})})}).catch(()=>{});let had=!!navigator.serviceWorker.controller,done=0;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had){had=true;return}if(done)return;done=1;const busy=()=>(window.US&&US.chatOpen&&US.chatOpen())||(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))||(window.MEDIA&&MEDIA.recording())||document.body.classList.contains('vwon')||document.querySelector('#uSheet.on input:focus');const go=()=>{try{save()}catch(e){}location.reload()};if(document.visibilityState==='visible'&&!busy()){toast('SofLuv обновился');setTimeout(go,1200)}else document.addEventListener('visibilitychange',function f(){if(document.visibilityState==='hidden'){document.removeEventListener('visibilitychange',f);go()}})})}
requestAnimationFrame(frame);
})();
