import { r as d, j as e } from "./main-CsGWx3h9.js";

const p = [
  "Airport", "Bank", "Beach", "Casino", "Cemetery", "Church", "Cinema", "Circus",
  "Cruise Ship", "Embassy", "Fire Station", "Gas Station", "Grocery Store",
  "Hospital", "Hotel", "Ice Cream Shop", "Library", "Lighthouse", "Military Base",
  "Museum", "Night Club", "Ocean Liner", "Park", "Pirate Ship", "Pizza Place",
  "Police Station", "Prison", "Restaurant", "School", "Space Station", "Stadium",
  "Submarine", "Supermarket", "Swimming Pool", "Theater", "Train Station",
  "University", "Zoo", "Amusement Park", "Aquarium", "Art Gallery", "Bakery",
  "Barbershop", "Bookstore", "Bowling Alley", "Candy Store", "Car Dealership",
  "Coffee Shop", "Construction Site", "Courthouse", "Dentist Office",
  "Department Store", "Farm", "Florist", "Gym", "Hair Salon", "Laundromat",
  "Mechanic Shop", "Movie Set", "Office Building", "Pet Store", "Pharmacy",
  "Playground", "Post Office", "Radio Station", "Ski Resort", "Spa",
  "Sports Bar", "Tax Office", "TV Studio", "Veterinary Clinic", "Winery",
  "Yoga Studio", "Antique Shop", "Archery Range", "Billiard Hall", "Brewery",
  "Camping Ground", "Comic Book Store", "Diner", "Escape Room", "Food Truck",
  "Golf Course", "Haunted House", "Ice Skating Rink", "Karaoke Bar",
  "Laser Tag Arena", "Miniature Golf", "Paintball Field", "Race Track",
  "Rock Climbing Gym", "Roller Rink", "Sushi Restaurant", "Tattoo Parlor",
  "Theme Park", "Trampoline Park", "Video Game Arcade", "Water Park"
];

function y() {
  return p[Math.floor(Math.random() * p.length)];
}

const x = 180;

function h() {
  return {
    phase: "setup",
    playerCount: 4,
    playerNames: Array.from({ length: 4 }, (r, s) => `Player ${s + 1}`),
    spyIndex: 0,
    secretWord: "",
    currentFlipIndex: 0,
    cardRevealed: !1,
    timerSeconds: x,
    timerRunning: !1,
    votes: {},
    currentVoterIndex: 0
  };
}

function f(r, s) {
  switch (s.type) {
    case "SET_PLAYER_COUNT": {
      const t = s.count,
        l = Array.from({ length: t }, (n, a) => r.playerNames[a] ?? `Player ${a + 1}`);
      return { ...r, playerCount: t, playerNames: l };
    }
    case "SET_PLAYER_NAME": {
      const t = [...r.playerNames];
      return (t[s.index] = s.name), { ...r, playerNames: t };
    }
    case "START_GAME": {
      const t = Math.floor(Math.random() * r.playerCount),
        l = y();
      return {
        ...r,
        phase: "flip",
        spyIndex: t,
        secretWord: l,
        currentFlipIndex: 0,
        cardRevealed: !1,
        timerSeconds: x,
        timerRunning: !1,
        votes: {},
        currentVoterIndex: 0
      };
    }
    case "REVEAL_CARD":
      return { ...r, cardRevealed: !0 };
    case "HIDE_CARD":
      return { ...r, cardRevealed: !1 };
    case "NEXT_FLIP": {
      const t = r.currentFlipIndex + 1;
      return t >= r.playerCount
        ? { ...r, phase: "discuss", cardRevealed: !1, timerRunning: !0 }
        : { ...r, currentFlipIndex: t, cardRevealed: !1 };
    }
    case "START_DISCUSS":
      return { ...r, phase: "discuss", timerRunning: !0 };
    case "TICK":
      return r.timerRunning
        ? r.timerSeconds <= 1
          ? { ...r, timerSeconds: 0, timerRunning: !1, phase: "vote" }
          : { ...r, timerSeconds: r.timerSeconds - 1 }
        : r;
    case "START_VOTE":
      return { ...r, phase: "vote", timerRunning: !1 };
    case "CAST_VOTE": {
      const t = { ...r.votes, [r.currentVoterIndex]: s.accusedIndex },
        l = r.currentVoterIndex + 1;
      return l >= r.playerCount
        ? { ...r, votes: t, phase: "result" }
        : { ...r, votes: t, currentVoterIndex: l };
    }
    case "RESET":
      return h();
    default:
      return r;
  }
}

function g(r) {
  const s = Math.floor(r / 60).toString().padStart(2, "0"),
    t = (r % 60).toString().padStart(2, "0");
  return `${s}:${t}`;
}

function b(r, s) {
  const t = {};
  for (let l = 0; l < s; l++) t[l] = 0;
  for (const l of Object.values(r)) t[l] = (t[l] ?? 0) + 1;
  return t;
}

function N() {
  const [r, s] = d.useReducer(f, void 0, h),
    t = d.useRef(null);
  return (
    d.useEffect(
      () => (
        r.timerRunning
          ? (t.current = setInterval(() => s({ type: "TICK" }), 1e3))
          : t.current && clearInterval(t.current),
        () => {
          t.current && clearInterval(t.current);
        }
      ),
      [r.timerRunning]
    ),
    e.jsxs("div", {
      className: "min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-4",
      children: [
        r.phase === "setup" && e.jsx(j, { state: r, dispatch: s }),
        r.phase === "flip" && e.jsx(S, { state: r, dispatch: s }),
        r.phase === "discuss" && e.jsx(v, { state: r, dispatch: s }),
        r.phase === "vote" && e.jsx(w, { state: r, dispatch: s }),
        r.phase === "result" && e.jsx(k, { state: r, dispatch: s })
      ]
    })
  );
}

function j({ state: r, dispatch: s }) {
  return e.jsxs("div", {
    className: "w-full max-w-md space-y-6",
    children: [
      e.jsxs("div", {
        className: "text-center",
        children: [
          e.jsx("h1", {
            className: "text-5xl font-black tracking-tight text-red-500 mb-1",
            children: "SPY"
          }),
          e.jsx("p", {
            className: "text-gray-400 text-sm",
            children: "The word-guessing imposter game"
          })
        ]
      }),
      e.jsxs("div", {
        className: "bg-gray-900 rounded-2xl p-6 space-y-5 border border-gray-800",
        children: [
          e.jsxs("div", {
            children: [
              e.jsx("label", {
                className: "block text-sm font-semibold text-gray-300 mb-2",
                children: "მოთამაშეების რაოდენობა"
              }),
              e.jsxs("div", {
                className: "flex items-center gap-3",
                children: [
                  e.jsx("button", {
                    onClick: () => s({ type: "SET_PLAYER_COUNT", count: Math.max(3, r.playerCount - 1) }),
                    className: "w-10 h-10 rounded-full bg-gray-700 hover:bg-gray-600 text-xl font-bold transition-colors flex items-center justify-center",
                    children: "−"
                  }),
                  e.jsx("span", {
                    className: "text-3xl font-bold w-10 text-center",
                    children: r.playerCount
                  }),
                  e.jsx("button", {
                    onClick: () => s({ type: "SET_PLAYER_COUNT", count: Math.min(12, r.playerCount + 1) }),
                    className: "w-10 h-10 rounded-full bg-gray-700 hover:bg-gray-600 text-xl font-bold transition-colors flex items-center justify-center",
                    children: "+"
                  }),
                  e.jsx("span", {
                    className: "text-gray-500 text-sm ml-1",
                    children: "(3–12)"
                  })
                ]
              })
            ]
          }),
          e.jsxs("div", {
            children: [
              e.jsx("label", {
                className: "block text-sm font-semibold text-gray-300 mb-2",
                children: "Player Names"
              }),
              e.jsx("div", {
                className: "space-y-2 max-h-64 overflow-y-auto pr-1",
                children: r.playerNames.map((t, l) =>
                  e.jsx(
                    "input",
                    {
                      type: "text",
                      value: t,
                      onChange: (n) => s({ type: "SET_PLAYER_NAME", index: l, name: n.target.value }),
                      className: "w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500 transition-colors",
                      placeholder: `Player ${l + 1}`
                    },
                    l
                  )
                )
              })
            ]
          })
        ]
      }),
      e.jsx("button", {
        onClick: () => s({ type: "START_GAME" }),
        className: "w-full py-4 bg-red-600 hover:bg-red-500 rounded-2xl text-lg font-bold transition-colors",
        children: "Start Game"
      }),
      e.jsxs("div", {
        className: "bg-gray-900 rounded-2xl p-5 border border-gray-800 text-sm text-gray-400 space-y-2",
        children: [
          e.jsx("p", {
            className: "text-gray-200 font-semibold",
            children: "How to Play"
          }),
          e.jsxs("p", {
            children: [
              "1. Each player secretly views their card — one player is the ",
              e.jsx("span", { className: "text-red-400 font-semibold", children: "Spy" }),
              ", the rest receive a shared secret word."
            ]
          }),
          e.jsxs("p", {
            children: [
              "2. Players take turns giving a ",
              e.jsx("span", { className: "text-yellow-400", children: "one-word clue" }),
              " related to the secret word without making it too obvious."
            ]
          }),
          e.jsxs("p", {
            children: [
              "3. After the timer runs out, players ",
              e.jsx("span", { className: "text-blue-400", children: "vote" }),
              " on who they think the Spy is."
            ]
          }),
          e.jsx("p", {
            children: "4. The Spy wins if they avoid being voted out or correctly guess the secret word!"
          })
        ]
      })
    ]
  });
}

function S({ state: r, dispatch: s }) {
  const t = r.playerNames[r.currentFlipIndex] || `Player ${r.currentFlipIndex + 1}`,
    l = r.currentFlipIndex === r.spyIndex;
  return e.jsxs("div", {
    className: "w-full max-w-sm flex flex-col items-center space-y-6",
    children: [
      e.jsxs("div", {
        className: "text-center",
        children: [
          e.jsxs("p", {
            className: "text-gray-400 text-sm",
            children: [r.currentFlipIndex + 1, " / ", r.playerCount]
          }),
          e.jsxs("h2", {
            className: "text-2xl font-bold mt-1",
            children: [t, "'s turn"]
          }),
          e.jsx("p", {
            className: "text-gray-400 text-sm mt-1",
            children: "Pass the device to this player"
          })
        ]
      }),
      e.jsx("div", {
        className: "relative w-64 h-80",
        style: { perspective: "1000px" },
        children: e.jsxs("div", {
          className: "w-full h-full relative transition-transform duration-700 cursor-pointer",
          style: {
            transformStyle: "preserve-3d",
            transform: r.cardRevealed ? "rotateY(180deg)" : "rotateY(0deg)"
          },
          onClick: () => {
            r.cardRevealed || s({ type: "REVEAL_CARD" });
          },
          children: [
            e.jsxs("div", {
              className: "absolute inset-0 rounded-2xl bg-gradient-to-br from-red-700 to-red-900 border-2 border-red-600 flex flex-col items-center justify-center gap-3 select-none",
              style: { backfaceVisibility: "hidden" },
              children: [
                e.jsx("div", { className: "text-6xl", children: "🃏" }),
                e.jsx("p", { className: "text-white font-bold text-lg", children: "Tap to Reveal" }),
                e.jsx("p", { className: "text-red-300 text-xs", children: "Make sure no one else is looking!" })
              ]
            }),
            e.jsx("div", {
              className: `absolute inset-0 rounded-2xl border-2 flex flex-col items-center justify-center gap-4 select-none ${
                l ? "bg-gradient-to-br from-gray-800 to-gray-950 border-red-500" : "bg-gradient-to-br from-blue-800 to-blue-950 border-blue-400"
              }`,
              style: { backfaceVisibility: "hidden", transform: "rotateY(180deg)" },
              children: l
                ? e.jsxs(e.Fragment, {
                    children: [
                      e.jsx("div", { className: "text-7xl", children: "🕵️" }),
                      e.jsx("p", { className: "text-red-400 font-black text-4xl tracking-widest", children: "SPY" }),
                      e.jsx("p", { className: "text-gray-400 text-sm text-center px-4", children: "You are the imposter! Blend in without knowing the word." })
                    ]
                  })
                : e.jsxs(e.Fragment, {
                    children: [
                      e.jsx("p", { className: "text-gray-300 text-sm uppercase tracking-widest", children: "Secret Word" }),
                      e.jsx("p", { className: "text-white font-black text-3xl text-center px-4", children: r.secretWord }),
                      e.jsx("p", { className: "text-blue-300 text-xs text-center px-4", children: "Remember this word. Don't reveal it!" })
                    ]
                  })
            })
          ]
        })
      }),
      r.cardRevealed &&
        e.jsx("button", {
          onClick: () => s({ type: "NEXT_FLIP" }),
          className: "w-full max-w-xs py-4 bg-gray-700 hover:bg-gray-600 rounded-2xl text-lg font-bold transition-colors",
          children: r.currentFlipIndex + 1 < r.playerCount ? "Done — Pass to Next Player" : "All Cards Seen — Start!"
        }),
      e.jsx("div", {
        className: "flex gap-1 mt-2",
        children: Array.from({ length: r.playerCount }, (n, a) =>
          e.jsx("div", { className: `w-2 h-2 rounded-full ${a <= r.currentFlipIndex ? "bg-red-500" : "bg-gray-700"}` }, a)
        )
      })
    ]
  });
}

function v({ state: r, dispatch: s }) {
  const t = r.timerSeconds / x,
    l = r.timerSeconds <= 30,
    n = 2 * Math.PI * 54;
  return e.jsxs("div", {
    className: "w-full max-w-sm flex flex-col items-center space-y-6",
    children: [
      e.jsxs("div", {
        className: "text-center",
        children: [
          e.jsx("h2", { className: "text-3xl font-black text-white", children: "Discussion Time" }),
          e.jsx("p", { className: "text-gray-400 text-sm mt-1", children: "Take turns saying a word related to the secret word" })
        ]
      }),
      e.jsxs("div", {
        className: "relative w-36 h-36",
        children: [
          e.jsxs("svg", {
            className: "w-full h-full -rotate-90",
            viewBox: "0 0 120 120",
            children: [
              e.jsx("circle", { cx: "60", cy: "60", r: "54", fill: "none", stroke: "#1f2937", strokeWidth: "8" }),
              e.jsx("circle", {
                cx: "60",
                cy: "60",
                r: "54",
                fill: "none",
                stroke: l ? "#ef4444" : "#3b82f6",
                strokeWidth: "8",
                strokeLinecap: "round",
                strokeDasharray: n,
                strokeDashoffset: n * (1 - t),
                className: "transition-all duration-1000"
              })
            ]
          }),
          e.jsxs("div", {
            className: "absolute inset-0 flex flex-col items-center justify-center",
            children: [
              e.jsx("span", { className: `text-3xl font-black tabular-nums ${l ? "text-red-400" : "text-white"}`, children: g(r.timerSeconds) }),
              l && e.jsx("span", { className: "text-red-400 text-xs font-semibold animate-pulse", children: "HURRY!" })
            ]
          })
        ]
      }),
      e.jsxs("div", {
        className: "w-full bg-gray-900 rounded-2xl p-4 border border-gray-800",
        children: [
          e.jsx("p", { className: "text-gray-400 text-xs font-semibold uppercase tracking-widest mb-3", children: "Players" }),
          e.jsx("div", {
            className: "flex flex-wrap gap-2",
            children: r.playerNames.map((a, o) => e.jsx("span", { className: "px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-200", children: a || `Player ${o + 1}` }, o))
          }),
          e.jsx("p", { className: "text-gray-500 text-xs mt-3", children: "Each player gives ONE word as a clue. The Spy must blend in!" })
        ]
      }),
      e.jsx("button", {
        onClick: () => s({ type: "START_VOTE" }),
        className: "w-full py-4 bg-yellow-600 hover:bg-yellow-500 rounded-2xl text-lg font-bold transition-colors",
        children: "Skip to Voting"
      })
    ]
  });
}

function w({ state: r, dispatch: s }) {
  const t = r.playerNames[r.currentVoterIndex] || `Player ${r.currentVoterIndex + 1}`;
  return e.jsxs("div", {
    className: "w-full max-w-sm flex flex-col items-center space-y-6",
    children: [
      e.jsxs("div", {
        className: "text-center",
        children: [
          e.jsxs("p", { className: "text-gray-400 text-sm", children: ["Vote ", r.currentVoterIndex + 1, " of ", r.playerCount] }),
          e.jsx("h2", { className: "text-2xl font-bold mt-1", children: t }),
          e.jsx("p", { className: "text-gray-400 text-sm mt-1", children: "Who do you think is the Spy?" })
        ]
      }),
      e.jsx("div", {
        className: "w-full space-y-2",
        children: r.playerNames.map((l, n) => {
          const a = n === r.currentVoterIndex;
          return e.jsxs(
            "button",
            {
              disabled: a,
              onClick: () => s({ type: "CAST_VOTE", accusedIndex: n }),
              className: `w-full py-4 rounded-2xl font-semibold text-base transition-colors ${
                a ? "bg-gray-800 text-gray-600 cursor-not-allowed" : "bg-gray-800 hover:bg-red-700 text-white border border-gray-700 hover:border-red-500"
              }`,
              children: [l || `Player ${n + 1}`, a && e.jsx("span", { className: "text-gray-600 text-xs ml-2", children: "(you)" })]
            },
            n
          );
        })
      }),
      e.jsx("div", {
        className: "flex gap-1",
        children: Array.from({ length: r.playerCount }, (l, n) =>
          e.jsx("div", { className: `w-2 h-2 rounded-full ${n < r.currentVoterIndex ? "bg-yellow-500" : n === r.currentVoterIndex ? "bg-white" : "bg-gray-700"}` }, n)
        )
      })
    ]
  });
}

function k({ state: r, dispatch: s }) {
  const t = b(r.votes, r.playerCount),
    l = Math.max(...Object.values(t)),
    n = Object.entries(t)
      .filter(([, c]) => c === l)
      .map(([c]) => Number(c)),
    a = n.length === 1 && n[0] === r.spyIndex,
    o = r.playerNames[r.spyIndex] || `Player ${r.spyIndex + 1}`;
  return e.jsxs("div", {
    className: "w-full max-w-sm flex flex-col items-center space-y-6",
    children: [
      e.jsxs("div", {
        className: `w-full rounded-2xl p-6 text-center ${a ? "bg-blue-900 border border-blue-500" : "bg-red-900 border border-red-500"}`,
        children: [
          e.jsx("div", { className: "text-5xl mb-2", children: a ? "🎉" : "🕵️" }),
          e.jsx("h2", { className: "text-2xl font-black", children: a ? "Spy Caught!" : "Spy Escapes!" }),
          e.jsx("p", {
            className: "text-sm mt-1 opacity-80",
            children: a ? "The players successfully identified the Spy." : n.includes(r.spyIndex) ? "It was a tie — the Spy survived!" : "The Spy blended in perfectly!"
          })
        ]
      }),
      e.jsxs("div", {
        className: "w-full bg-gray-900 rounded-2xl p-5 border border-gray-800 text-center",
        children: [
          e.jsx("p", { className: "text-gray-400 text-xs uppercase tracking-widest mb-1", children: "The Spy Was" }),
          e.jsx("p", { className: "text-3xl font-black text-red-400", children: o }),
          e.jsxs("p", {
            className: "text-gray-400 text-xs mt-2",
            children: ["Secret Word: ", e.jsx("span", { className: "text-white font-semibold", children: r.secretWord })]
          })
        ]
      }),
      e.jsxs("div", {
        className: "w-full bg-gray-900 rounded-2xl p-5 border border-gray-800",
        children: [
          e.jsx("p", { className: "text-gray-400 text-xs font-semibold uppercase tracking-widest mb-3", children: "Vote Results" }),
          e.jsx("div", {
            className: "space-y-2",
            children: r.playerNames.map((c, i) => {
              const u = t[i] ?? 0,
                m = i === r.spyIndex;
              return e.jsxs(
                "div",
                {
                  className: "flex items-center gap-3",
                  children: [
                    e.jsxs("span", {
                      className: "text-sm text-gray-300 w-32 truncate",
                      children: [c || `Player ${i + 1}`, m && e.jsx("span", { className: "text-red-400 ml-1", children: "🕵️" })]
                    }),
                    e.jsx("div", {
                      className: "flex-1 bg-gray-800 rounded-full h-3 overflow-hidden",
                      children: e.jsx("div", {
                        className: `h-full rounded-full transition-all ${m ? "bg-red-500" : "bg-blue-500"}`,
                        style: { width: `${l > 0 ? (u / l) * 100 : 0}%` }
                      })
                    }),
                    e.jsx("span", { className: "text-sm text-gray-400 w-4 text-right", children: u })
                  ]
                },
                i
              );
            })
          })
        ]
      }),
      e.jsx("button", {
        onClick: () => s({ type: "RESET" }),
        className: "w-full py-4 bg-red-600 hover:bg-red-500 rounded-2xl text-lg font-bold transition-colors",
        children: "Play Again"
      })
    ]
  });
}

function C() {
  return e.jsx(N, {});
}

export { C as component };