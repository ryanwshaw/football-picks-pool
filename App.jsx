import { useState, useEffect, useCallback, useRef } from "react";
import { db, ref, onValue, set } from "./firebase";

/* ─── DATA ──────────────────────────────────────────────── */

const WEEKS = {
  1: {
    label: "Week 1",
    startDate: "2026-09-09",
    games: [
      { id: 1, away: "Patriots", home: "Seahawks", spread: "SEA -3.5", day: "Wed 9/9", time: "8:20 PM", tv: "NBC" },
      { id: 2, away: "49ers", home: "Rams", spread: "LAR -2.5", day: "Thu 9/10", time: "8:35 PM", tv: "Netflix" },
      { id: 3, away: "Bears", home: "Panthers", spread: "CHI -2.5", day: "Sun 9/13", time: "1:00 PM", tv: "FOX" },
      { id: 4, away: "Buccaneers", home: "Bengals", spread: "CIN -3.5", day: "Sun 9/13", time: "1:00 PM", tv: "FOX" },
      { id: 5, away: "Saints", home: "Lions", spread: "DET -6.5", day: "Sun 9/13", time: "1:00 PM", tv: "FOX" },
      { id: 6, away: "Bills", home: "Texans", spread: "BUF -1.5", day: "Sun 9/13", time: "1:00 PM", tv: "CBS" },
      { id: 7, away: "Ravens", home: "Colts", spread: "BAL -3.5", day: "Sun 9/13", time: "1:00 PM", tv: "CBS" },
      { id: 8, away: "Browns", home: "Jaguars", spread: "JAX -7.5", day: "Sun 9/13", time: "1:00 PM", tv: "CBS" },
      { id: 9, away: "Falcons", home: "Steelers", spread: "PIT -2.5", day: "Sun 9/13", time: "1:00 PM", tv: "FOX" },
      { id: 10, away: "Jets", home: "Titans", spread: "TEN -1.5", day: "Sun 9/13", time: "1:00 PM", tv: "CBS" },
      { id: 11, away: "Cardinals", home: "Chargers", spread: "LAC -11.5", day: "Sun 9/13", time: "4:25 PM", tv: "CBS" },
      { id: 12, away: "Dolphins", home: "Raiders", spread: "LVR -3.5", day: "Sun 9/13", time: "4:25 PM", tv: "FOX" },
      { id: 13, away: "Packers", home: "Vikings", spread: "GB -1.5", day: "Sun 9/13", time: "4:25 PM", tv: "CBS" },
      { id: 14, away: "Commanders", home: "Eagles", spread: "PHI -5.5", day: "Sun 9/13", time: "4:25 PM", tv: "FOX" },
      { id: 15, away: "Cowboys", home: "Giants", spread: "DAL -2.5", day: "Sun 9/13", time: "8:20 PM", tv: "NBC" },
      { id: 16, away: "Broncos", home: "Chiefs", spread: "KC -2.5", day: "Mon 9/14", time: "8:15 PM", tv: "ESPN" },
    ],
  },
  2: {
    label: "Week 2",
    startDate: "2026-09-17",
    games: [
      { id: 1, away: "Lions", home: "Bills", spread: "BUF -5", day: "Thu 9/17", time: "8:15 PM", tv: "Prime" },
      { id: 2, away: "Panthers", home: "Falcons", spread: "CAR -2", day: "Sun 9/20", time: "1:00 PM", tv: "FOX" },
      { id: 3, away: "Saints", home: "Ravens", spread: "BAL -8.5", day: "Sun 9/20", time: "1:00 PM", tv: "CBS" },
      { id: 4, away: "Vikings", home: "Bears", spread: "CHI -5.5", day: "Sun 9/20", time: "1:00 PM", tv: "FOX" },
      { id: 5, away: "Bengals", home: "Texans", spread: "HOU -2.5", day: "Sun 9/20", time: "1:00 PM", tv: "CBS" },
      { id: 6, away: "Steelers", home: "Patriots", spread: "NE -5.5", day: "Sun 9/20", time: "1:00 PM", tv: "CBS" },
      { id: 7, away: "Packers", home: "Jets", spread: "GB -3.5", day: "Sun 9/20", time: "1:00 PM", tv: "FOX" },
      { id: 8, away: "Browns", home: "Buccaneers", spread: "TB -8", day: "Sun 9/20", time: "1:00 PM", tv: "FOX" },
      { id: 9, away: "Eagles", home: "Titans", spread: "PHI -7", day: "Sun 9/20", time: "4:05 PM", tv: "FOX" },
      { id: 10, away: "Jaguars", home: "Broncos", spread: "DEN -2.5", day: "Sun 9/20", time: "4:05 PM", tv: "CBS" },
      { id: 11, away: "Raiders", home: "Chargers", spread: "LAC -7", day: "Sun 9/20", time: "4:25 PM", tv: "CBS" },
      { id: 12, away: "Seahawks", home: "Cardinals", spread: "SEA -4.5", day: "Sun 9/20", time: "4:25 PM", tv: "FOX" },
      { id: 13, away: "Commanders", home: "Cowboys", spread: "DAL -4", day: "Sun 9/20", time: "4:25 PM", tv: "FOX" },
      { id: 14, away: "Dolphins", home: "49ers", spread: "SF -13", day: "Sun 9/20", time: "8:20 PM", tv: "NBC" },
      { id: 15, away: "Colts", home: "Chiefs", spread: "KC -6.5", day: "Mon 9/21", time: "8:15 PM", tv: "ESPN" },
      { id: 16, away: "Giants", home: "Rams", spread: "LAR -7", day: "Mon 9/21", time: "8:15 PM", tv: "ABC" },
    ],
  },
  3: {
    label: "Week 3",
    startDate: "2026-09-24",
    games: [
      { id: 1, away: "Falcons", home: "Packers", spread: "GB -7", day: "Thu 9/24", time: "8:15 PM", tv: "Prime" },
      { id: 2, away: "Ravens", home: "Cowboys", spread: "BAL -3", day: "Sun 9/27", time: "Brazil", tv: "TBD" },
      { id: 3, away: "Chiefs", home: "Dolphins", spread: "KC -11.5", day: "Sun 9/27", time: "1:00 PM", tv: "CBS" },
      { id: 4, away: "Titans", home: "Giants", spread: "NYG -6", day: "Sun 9/27", time: "1:00 PM", tv: "CBS" },
      { id: 5, away: "Bengals", home: "Steelers", spread: "CIN -3.5", day: "Sun 9/27", time: "1:00 PM", tv: "CBS" },
      { id: 6, away: "Seahawks", home: "Commanders", spread: "SEA -6.5", day: "Sun 9/27", time: "1:00 PM", tv: "FOX" },
      { id: 7, away: "Chargers", home: "Bills", spread: "BUF -7", day: "Sun 9/27", time: "1:00 PM", tv: "CBS" },
      { id: 8, away: "Jets", home: "Lions", spread: "DET -6.5", day: "Sun 9/27", time: "1:00 PM", tv: "FOX" },
      { id: 9, away: "Texans", home: "Colts", spread: "HOU -2.5", day: "Sun 9/27", time: "1:00 PM", tv: "CBS" },
      { id: 10, away: "Panthers", home: "Browns", spread: "CAR -2.5", day: "Sun 9/27", time: "1:00 PM", tv: "FOX" },
      { id: 11, away: "Patriots", home: "Jaguars", spread: "JAX -2.5", day: "Sun 9/27", time: "1:00 PM", tv: "CBS" },
      { id: 12, away: "Vikings", home: "Buccaneers", spread: "MIN -2.5", day: "Sun 9/27", time: "1:00 PM", tv: "FOX" },
      { id: 13, away: "Raiders", home: "Saints", spread: "NO -3", day: "Sun 9/27", time: "1:00 PM", tv: "CBS" },
      { id: 14, away: "Cardinals", home: "49ers", spread: "SF -8.5", day: "Sun 9/27", time: "4:25 PM", tv: "FOX" },
      { id: 15, away: "Rams", home: "Broncos", spread: "LAR -2.5", day: "Sun 9/27", time: "8:20 PM", tv: "NBC" },
      { id: 16, away: "Eagles", home: "Bears", spread: "PHI -3.5", day: "Mon 9/28", time: "8:15 PM", tv: "ESPN" },
    ],
  },
  4: {
    label: "Week 4",
    startDate: "2026-10-01",
    games: [
      { id: 1, away: "Steelers", home: "Browns", spread: "PIT -2.5", day: "Thu 10/1", time: "8:15 PM", tv: "Prime" },
      { id: 2, away: "Colts", home: "Commanders", spread: "IND -3.5", day: "Sun 10/4", time: "9:30 AM (London)", tv: "NFLN" },
      { id: 3, away: "Cardinals", home: "Giants", spread: "ARI -1.5", day: "Sun 10/4", time: "1:00 PM", tv: "FOX" },
      { id: 4, away: "Cowboys", home: "Texans", spread: "HOU -2.5", day: "Sun 10/4", time: "1:00 PM", tv: "FOX" },
      { id: 5, away: "Packers", home: "Buccaneers", spread: "GB -4", day: "Sun 10/4", time: "1:00 PM", tv: "FOX" },
      { id: 6, away: "Jaguars", home: "Bengals", spread: "CIN -2.5", day: "Sun 10/4", time: "1:00 PM", tv: "CBS" },
      { id: 7, away: "Rams", home: "Eagles", spread: "LAR -3", day: "Sun 10/4", time: "1:00 PM", tv: "FOX" },
      { id: 8, away: "Patriots", home: "Bills", spread: "BUF -6.5", day: "Sun 10/4", time: "1:00 PM", tv: "CBS" },
      { id: 9, away: "Jets", home: "Bears", spread: "CHI -3.5", day: "Sun 10/4", time: "1:00 PM", tv: "CBS" },
      { id: 10, away: "Titans", home: "Ravens", spread: "BAL -11.5", day: "Sun 10/4", time: "1:00 PM", tv: "CBS" },
      { id: 11, away: "Dolphins", home: "Vikings", spread: "MIN -10.5", day: "Sun 10/4", time: "1:00 PM", tv: "CBS" },
      { id: 12, away: "Lions", home: "Panthers", spread: "DET -3.5", day: "Sun 10/4", time: "1:00 PM", tv: "FOX" },
      { id: 13, away: "Broncos", home: "49ers", spread: "SF -2.5", day: "Sun 10/4", time: "4:05 PM", tv: "CBS" },
      { id: 14, away: "Chargers", home: "Seahawks", spread: "SEA -7", day: "Sun 10/4", time: "4:25 PM", tv: "FOX" },
      { id: 15, away: "Chiefs", home: "Raiders", spread: "KC -4.5", day: "Sun 10/4", time: "8:20 PM", tv: "NBC" },
      { id: 16, away: "Falcons", home: "Saints", spread: "NO -2.5", day: "Mon 10/5", time: "8:15 PM", tv: "ESPN" },
    ],
  },
  5: {
    label: "Week 5",
    startDate: "2026-10-08",
    games: [
      { id: 1, away: "Buccaneers", home: "Cowboys", spread: "DAL -8", day: "Thu 10/8", time: "8:15 PM", tv: "Prime" },
      { id: 2, away: "Eagles", home: "Jaguars", spread: "JAX -6.5", day: "Sun 10/11", time: "9:30 AM (London)", tv: "NFLN" },
      { id: 3, away: "Bears", home: "Packers", spread: "CHI -3", day: "Sun 10/11", time: "1:00 PM", tv: "FOX" },
      { id: 4, away: "Bengals", home: "Dolphins", spread: "CIN -7.5", day: "Sun 10/11", time: "1:00 PM", tv: "CBS" },
      { id: 5, away: "Browns", home: "Jets", spread: "NYJ -2.5", day: "Sun 10/11", time: "1:00 PM", tv: "CBS" },
      { id: 6, away: "Texans", home: "Titans", spread: "HOU -7", day: "Sun 10/11", time: "1:00 PM", tv: "CBS" },
      { id: 7, away: "Colts", home: "Steelers", spread: "PIT -2.5", day: "Sun 10/11", time: "1:00 PM", tv: "CBS" },
      { id: 8, away: "Raiders", home: "Patriots", spread: "NE -3.5", day: "Sun 10/11", time: "1:00 PM", tv: "CBS" },
      { id: 9, away: "Vikings", home: "Saints", spread: "MIN -2", day: "Sun 10/11", time: "1:00 PM", tv: "FOX" },
      { id: 10, away: "Giants", home: "Commanders", spread: "WAS -3.5", day: "Sun 10/11", time: "1:00 PM", tv: "FOX" },
      { id: 11, away: "Ravens", home: "Falcons", spread: "BAL -3", day: "Sun 10/11", time: "1:00 PM", tv: "CBS" },
      { id: 12, away: "Broncos", home: "Chargers", spread: "DEN -3.5", day: "Sun 10/11", time: "4:05 PM", tv: "CBS" },
      { id: 13, away: "Lions", home: "Cardinals", spread: "DET -4.5", day: "Sun 10/11", time: "4:25 PM", tv: "FOX" },
      { id: 14, away: "49ers", home: "Seahawks", spread: "SEA -3", day: "Sun 10/11", time: "8:20 PM", tv: "NBC" },
      { id: 15, away: "Bills", home: "Rams", spread: "LAR -2.5", day: "Mon 10/12", time: "8:15 PM", tv: "ESPN" },
    ],
  },
  6: {
    label: "Week 6",
    startDate: "2026-10-15",
    games: [
      { id: 1, away: "Seahawks", home: "Broncos", spread: "SEA -3", day: "Thu 10/15", time: "8:15 PM", tv: "Prime" },
      { id: 2, away: "Texans", home: "Jaguars", spread: "JAX -3", day: "Sun 10/18", time: "9:30 AM (London)", tv: "NFLN" },
      { id: 3, away: "Ravens", home: "Browns", spread: "BAL -3.5", day: "Sun 10/18", time: "1:00 PM", tv: "CBS" },
      { id: 4, away: "Bears", home: "Falcons", spread: "ATL -1.5", day: "Sun 10/18", time: "1:00 PM", tv: "FOX" },
      { id: 5, away: "Panthers", home: "Eagles", spread: "PHI -1.5", day: "Sun 10/18", time: "1:00 PM", tv: "FOX" },
      { id: 6, away: "Saints", home: "Giants", spread: "NYG -1.5", day: "Sun 10/18", time: "1:00 PM", tv: "FOX" },
      { id: 7, away: "Jets", home: "Patriots", spread: "NE -7", day: "Sun 10/18", time: "1:00 PM", tv: "CBS" },
      { id: 8, away: "Titans", home: "Colts", spread: "IND -7", day: "Sun 10/18", time: "1:00 PM", tv: "CBS" },
      { id: 9, away: "Steelers", home: "Buccaneers", spread: "PIT -3", day: "Sun 10/18", time: "1:00 PM", tv: "CBS" },
      { id: 10, away: "Cardinals", home: "Rams", spread: "LAR -12.5", day: "Sun 10/18", time: "4:05 PM", tv: "FOX" },
      { id: 11, away: "Chargers", home: "Chiefs", spread: "KC -8.5", day: "Sun 10/18", time: "4:25 PM", tv: "CBS" },
      { id: 12, away: "Bills", home: "Raiders", spread: "BUF -6", day: "Sun 10/18", time: "4:25 PM", tv: "CBS" },
      { id: 13, away: "Cowboys", home: "Packers", spread: "GB -1.5", day: "Sun 10/18", time: "8:20 PM", tv: "NBC" },
      { id: 14, away: "Commanders", home: "49ers", spread: "SF -7.5", day: "Mon 10/19", time: "8:15 PM", tv: "ESPN" },
    ],
  },
  7: {
    label: "Week 7",
    startDate: "2026-10-22",
    games: [
      { id: 1, away: "Patriots", home: "Bears", spread: "CHI -2.5", day: "Thu 10/22", time: "8:15 PM", tv: "Prime" },
      { id: 2, away: "Steelers", home: "Saints", spread: "PIT -2.5", day: "Sun 10/25", time: "9:30 AM (Paris)", tv: "NFLN" },
      { id: 3, away: "Colts", home: "Vikings", spread: "MIN -6", day: "Sun 10/25", time: "1:00 PM", tv: "CBS" },
      { id: 4, away: "Bengals", home: "Ravens", spread: "BAL -3", day: "Sun 10/25", time: "1:00 PM", tv: "CBS" },
      { id: 5, away: "Giants", home: "Texans", spread: "HOU -9.5", day: "Sun 10/25", time: "1:00 PM", tv: "FOX" },
      { id: 6, away: "Dolphins", home: "Jets", spread: "NYJ -4.5", day: "Sun 10/25", time: "1:00 PM", tv: "CBS" },
      { id: 7, away: "Browns", home: "Titans", spread: "CLE -1.5", day: "Sun 10/25", time: "1:00 PM", tv: "CBS" },
      { id: 8, away: "49ers", home: "Falcons", spread: "SF -4.5", day: "Sun 10/25", time: "1:00 PM", tv: "FOX" },
      { id: 9, away: "Buccaneers", home: "Panthers", spread: "CAR -3", day: "Sun 10/25", time: "1:00 PM", tv: "FOX" },
      { id: 10, away: "Broncos", home: "Cardinals", spread: "DEN -4.5", day: "Sun 10/25", time: "4:05 PM", tv: "CBS" },
      { id: 11, away: "Packers", home: "Lions", spread: "DET -3", day: "Sun 10/25", time: "4:25 PM", tv: "FOX" },
      { id: 12, away: "Rams", home: "Raiders", spread: "LAR -5.5", day: "Sun 10/25", time: "4:25 PM", tv: "FOX" },
      { id: 13, away: "Chiefs", home: "Seahawks", spread: "SEA -2.5", day: "Sun 10/25", time: "8:20 PM", tv: "NBC" },
      { id: 14, away: "Cowboys", home: "Eagles", spread: "DAL -5.5", day: "Mon 10/26", time: "8:15 PM", tv: "ESPN" },
    ],
  },
  8: {
    label: "Week 8",
    startDate: "2026-10-29",
    games: [
      { id: 1, away: "Panthers", home: "Packers", spread: "GB -3.5", day: "Thu 10/29", time: "8:15 PM", tv: "Prime" },
      { id: 2, away: "Titans", home: "Bengals", spread: "CIN -10.5", day: "Sun 11/1", time: "1:00 PM", tv: "CBS" },
      { id: 3, away: "Ravens", home: "Bills", spread: "BUF -3.5", day: "Sun 11/1", time: "1:00 PM", tv: "CBS" },
      { id: 4, away: "Cardinals", home: "Cowboys", spread: "DAL -6.5", day: "Sun 11/1", time: "1:00 PM", tv: "FOX" },
      { id: 5, away: "Browns", home: "Steelers", spread: "PIT -3.5", day: "Sun 11/1", time: "1:00 PM", tv: "CBS" },
      { id: 6, away: "Colts", home: "Jaguars", spread: "JAX -7.5", day: "Sun 11/1", time: "1:00 PM", tv: "CBS" },
      { id: 7, away: "Vikings", home: "Lions", spread: "DET -3", day: "Sun 11/1", time: "1:00 PM", tv: "FOX" },
      { id: 8, away: "Falcons", home: "Buccaneers", spread: "TB -1.5", day: "Sun 11/1", time: "1:00 PM", tv: "FOX" },
      { id: 9, away: "Raiders", home: "Jets", spread: "NYJ -1.5", day: "Sun 11/1", time: "1:00 PM", tv: "CBS" },
      { id: 10, away: "Patriots", home: "Dolphins", spread: "NE -7.5", day: "Sun 11/1", time: "1:00 PM", tv: "CBS" },
      { id: 11, away: "Chargers", home: "Rams", spread: "LAR -7", day: "Sun 11/1", time: "4:05 PM", tv: "FOX" },
      { id: 12, away: "Chiefs", home: "Broncos", spread: "KC -1.5", day: "Sun 11/1", time: "4:25 PM", tv: "CBS" },
      { id: 13, away: "Eagles", home: "Commanders", spread: "WAS -3.5", day: "Sun 11/1", time: "8:20 PM", tv: "NBC" },
      { id: 14, away: "Bears", home: "Seahawks", spread: "SEA -3", day: "Mon 11/2", time: "8:15 PM", tv: "ESPN" },
    ],
  },
  9: {
    label: "Week 9",
    startDate: "2026-11-05",
    games: [
      { id: 1, away: "Jaguars", home: "Ravens", spread: "JAX -7.5", day: "Thu 11/5", time: "8:15 PM", tv: "Prime" },
      { id: 2, away: "Bengals", home: "Falcons", spread: "CIN -3.5", day: "Sun 11/8", time: "9:30 AM (Madrid)", tv: "NFLN" },
      { id: 3, away: "Broncos", home: "Panthers", spread: "DEN -2.5", day: "Sun 11/8", time: "1:00 PM", tv: "CBS" },
      { id: 4, away: "Giants", home: "Eagles", spread: "NYG -2.5", day: "Sun 11/8", time: "1:00 PM", tv: "FOX" },
      { id: 5, away: "Browns", home: "Saints", spread: "NO -2.5", day: "Sun 11/8", time: "1:00 PM", tv: "CBS" },
      { id: 6, away: "Cowboys", home: "Colts", spread: "DAL -5.5", day: "Sun 11/8", time: "1:00 PM", tv: "FOX" },
      { id: 7, away: "Lions", home: "Dolphins", spread: "DET -7", day: "Sun 11/8", time: "1:00 PM", tv: "FOX" },
      { id: 8, away: "Rams", home: "Commanders", spread: "LAR -5.5", day: "Sun 11/8", time: "1:00 PM", tv: "FOX" },
      { id: 9, away: "Jets", home: "Chiefs", spread: "KC -10", day: "Sun 11/8", time: "1:00 PM", tv: "CBS" },
      { id: 10, away: "Texans", home: "Chargers", spread: "HOU -3.5", day: "Sun 11/8", time: "4:05 PM", tv: "CBS" },
      { id: 11, away: "Raiders", home: "49ers", spread: "SF -8.5", day: "Sun 11/8", time: "4:05 PM", tv: "CBS" },
      { id: 12, away: "Cardinals", home: "Seahawks", spread: "SEA -11.5", day: "Sun 11/8", time: "4:25 PM", tv: "FOX" },
      { id: 13, away: "Packers", home: "Patriots", spread: "NE -2.5", day: "Sun 11/8", time: "4:25 PM", tv: "FOX" },
      { id: 14, away: "Buccaneers", home: "Bears", spread: "CHI -6", day: "Sun 11/8", time: "8:20 PM", tv: "NBC" },
      { id: 15, away: "Bills", home: "Vikings", spread: "BUF -3", day: "Mon 11/9", time: "8:15 PM", tv: "ESPN" },
    ],
  },
  10: {
    label: "Week 10",
    startDate: "2026-11-12",
    games: [
      { id: 1, away: "Commanders", home: "Giants", spread: "NYG -1.5", day: "Thu 11/12", time: "8:15 PM", tv: "Prime" },
      { id: 2, away: "Patriots", home: "Lions", spread: "DET -2.5", day: "Sun 11/15", time: "9:30 AM (Munich)", tv: "NFLN" },
      { id: 3, away: "Bills", home: "Jets", spread: "BUF -8.5", day: "Sun 11/15", time: "1:00 PM", tv: "CBS" },
      { id: 4, away: "Panthers", home: "Saints", spread: "CAR -1.5", day: "Sun 11/15", time: "1:00 PM", tv: "FOX" },
      { id: 5, away: "Texans", home: "Browns", spread: "HOU -4.5", day: "Sun 11/15", time: "1:00 PM", tv: "CBS" },
      { id: 6, away: "Jaguars", home: "Titans", spread: "JAX -10", day: "Sun 11/15", time: "1:00 PM", tv: "CBS" },
      { id: 7, away: "Chiefs", home: "Falcons", spread: "KC -3", day: "Sun 11/15", time: "1:00 PM", tv: "CBS" },
      { id: 8, away: "Dolphins", home: "Colts", spread: "IND -2.5", day: "Sun 11/15", time: "1:00 PM", tv: "CBS" },
      { id: 9, away: "Vikings", home: "Packers", spread: "GB -3", day: "Sun 11/15", time: "1:00 PM", tv: "FOX" },
      { id: 10, away: "Rams", home: "Cardinals", spread: "LAR -7.5", day: "Sun 11/15", time: "4:05 PM", tv: "FOX" },
      { id: 11, away: "Seahawks", home: "Raiders", spread: "SEA -3", day: "Sun 11/15", time: "4:05 PM", tv: "FOX" },
      { id: 12, away: "49ers", home: "Cowboys", spread: "SF -4.5", day: "Sun 11/15", time: "4:25 PM", tv: "FOX" },
      { id: 13, away: "Steelers", home: "Bengals", spread: "CIN -3.5", day: "Sun 11/15", time: "8:20 PM", tv: "NBC" },
      { id: 14, away: "Chargers", home: "Ravens", spread: "BAL -3.5", day: "Mon 11/16", time: "8:15 PM", tv: "ESPN" },
    ],
  },
  11: {
    label: "Week 11",
    startDate: "2026-11-19",
    games: [
      { id: 1, away: "Colts", home: "Texans", spread: "HOU -9.5", day: "Thu 11/19", time: "8:15 PM", tv: "Prime" },
      { id: 2, away: "Saints", home: "Bears", spread: "CHI -9.5", day: "Sun 11/22", time: "1:00 PM", tv: "FOX" },
      { id: 3, away: "Buccaneers", home: "Lions", spread: "DET -6", day: "Sun 11/22", time: "1:00 PM", tv: "FOX" },
      { id: 4, away: "Steelers", home: "Eagles", spread: "PIT -4.5", day: "Sun 11/22", time: "1:00 PM", tv: "CBS" },
      { id: 5, away: "Dolphins", home: "Bills", spread: "BUF -16.5", day: "Sun 11/22", time: "1:00 PM", tv: "CBS" },
      { id: 6, away: "Ravens", home: "Panthers", spread: "CAR -1.5", day: "Sun 11/22", time: "1:00 PM", tv: "CBS" },
      { id: 7, away: "Jaguars", home: "Giants", spread: "JAX -6.5", day: "Sun 11/22", time: "1:00 PM", tv: "CBS" },
      { id: 8, away: "Jets", home: "Chargers", spread: "LAC -3", day: "Sun 11/22", time: "4:05 PM", tv: "CBS" },
      { id: 9, away: "Raiders", home: "Broncos", spread: "DEN -8.5", day: "Sun 11/22", time: "4:05 PM", tv: "CBS" },
      { id: 10, away: "Cardinals", home: "Chiefs", spread: "KC -14.5", day: "Sun 11/22", time: "4:25 PM", tv: "FOX" },
      { id: 11, away: "Titans", home: "Cowboys", spread: "DAL -7.5", day: "Sun 11/22", time: "4:25 PM", tv: "FOX" },
      { id: 12, away: "Vikings", home: "49ers", spread: "SF -3.5", day: "Sun 11/22", time: "8:20 PM (Mexico City)", tv: "NBC" },
      { id: 13, away: "Bengals", home: "Commanders", spread: "CIN -3.5", day: "Mon 11/23", time: "8:15 PM", tv: "ESPN" },
    ],
  },
  12: {
    label: "Week 12",
    startDate: "2026-11-25",
    games: [
      { id: 1, away: "Packers", home: "Rams", spread: "LAR -2.5", day: "Wed 11/25", time: "8:00 PM", tv: "Netflix" },
      { id: 2, away: "Bears", home: "Lions", spread: "CHI -2.5", day: "Thu 11/26", time: "1:00 PM", tv: "CBS" },
      { id: 3, away: "Eagles", home: "Cowboys", spread: "DAL -8.5", day: "Thu 11/26", time: "4:30 PM", tv: "FOX" },
      { id: 4, away: "Chiefs", home: "Bills", spread: "BUF -2.5", day: "Thu 11/26", time: "8:20 PM", tv: "NBC" },
      { id: 5, away: "Broncos", home: "Steelers", spread: "DEN -2.5", day: "Fri 11/27", time: "3:00 PM", tv: "Prime" },
      { id: 6, away: "Saints", home: "Bengals", spread: "CIN -10.5", day: "Sun 11/29", time: "1:00 PM", tv: "FOX" },
      { id: 7, away: "Giants", home: "Colts", spread: "NYG -6.5", day: "Sun 11/29", time: "1:00 PM", tv: "FOX" },
      { id: 8, away: "Jets", home: "Dolphins", spread: "NYJ -3.5", day: "Sun 11/29", time: "1:00 PM", tv: "CBS" },
      { id: 9, away: "Falcons", home: "Vikings", spread: "MIN -6.5", day: "Sun 11/29", time: "1:00 PM", tv: "FOX" },
      { id: 10, away: "Titans", home: "Jaguars", spread: "JAX -14.5", day: "Sun 11/29", time: "1:00 PM", tv: "CBS" },
      { id: 11, away: "Ravens", home: "Texans", spread: "HOU -6.5", day: "Sun 11/29", time: "1:00 PM", tv: "CBS" },
      { id: 12, away: "Patriots", home: "Chargers", spread: "LAC -1.5", day: "Sun 11/29", time: "4:05 PM", tv: "CBS" },
      { id: 13, away: "Commanders", home: "Cardinals", spread: "WAS -7.5", day: "Sun 11/29", time: "4:05 PM", tv: "FOX" },
      { id: 14, away: "Seahawks", home: "49ers", spread: "SF -3.5", day: "Sun 11/29", time: "4:25 PM", tv: "FOX" },
      { id: 15, away: "Raiders", home: "Browns", spread: "CLE -4.5", day: "Sun 11/29", time: "8:20 PM", tv: "NBC" },
      { id: 16, away: "Panthers", home: "Buccaneers", spread: "TB -2.5", day: "Mon 11/30", time: "8:15 PM", tv: "ESPN" },
    ],
  },
  13: {
    label: "Week 13",
    startDate: "2026-12-03",
    games: [
      { id: 1, away: "Chiefs", home: "Rams", spread: "KC -1.5", day: "Thu 12/3", time: "8:15 PM", tv: "Prime" },
      { id: 2, away: "49ers", home: "Giants", spread: "SF -5.5", day: "Sun 12/6", time: "1:00 PM", tv: "FOX" },
      { id: 3, away: "Bengals", home: "Browns", spread: "CIN -8.5", day: "Sun 12/6", time: "1:00 PM", tv: "CBS" },
      { id: 4, away: "Chargers", home: "Buccaneers", spread: "TB -6.5", day: "Sun 12/6", time: "1:00 PM", tv: "CBS" },
      { id: 5, away: "Commanders", home: "Titans", spread: "WAS -5.5", day: "Sun 12/6", time: "1:00 PM", tv: "CBS" },
      { id: 6, away: "Jaguars", home: "Bears", spread: "CHI -3.5", day: "Sun 12/6", time: "1:00 PM", tv: "FOX" },
      { id: 7, away: "Lions", home: "Falcons", spread: "DET -4.5", day: "Sun 12/6", time: "1:00 PM", tv: "CBS" },
      { id: 8, away: "Packers", home: "Saints", spread: "GB -6.5", day: "Sun 12/6", time: "1:00 PM", tv: "FOX" },
      { id: 9, away: "Dolphins", home: "Broncos", spread: "DEN -15.5", day: "Sun 12/6", time: "4:05 PM", tv: "FOX" },
      { id: 10, away: "Eagles", home: "Cardinals", spread: "PHI -3.5", day: "Sun 12/6", time: "4:05 PM", tv: "FOX" },
      { id: 11, away: "Bills", home: "Patriots", spread: "BUF -10", day: "Sun 12/6", time: "4:25 PM", tv: "CBS" },
      { id: 12, away: "Panthers", home: "Vikings", spread: "MIN -5.5", day: "Sun 12/6", time: "4:25 PM", tv: "CBS" },
      { id: 13, away: "Texans", home: "Steelers", spread: "HOU -3", day: "Sun 12/6", time: "8:20 PM", tv: "NBC" },
      { id: 14, away: "Cowboys", home: "Seahawks", spread: "SEA -6.5", day: "Mon 12/7", time: "8:15 PM", tv: "ESPN/ABC" },
    ],
  },
  14: {
    label: "Week 14",
    startDate: "2026-12-10",
    games: [
      { id: 1, away: "Vikings", home: "Patriots", spread: "MIN -5.5", day: "Thu 12/10", time: "8:15 PM", tv: "Prime" },
      { id: 2, away: "Falcons", home: "Browns", spread: "CLE -4.5", day: "Sun 12/13", time: "1:00 PM", tv: "FOX" },
      { id: 3, away: "Bears", home: "Dolphins", spread: "CHI -17.5", day: "Sun 12/13", time: "1:00 PM", tv: "FOX" },
      { id: 4, away: "Broncos", home: "Jets", spread: "DEN -2.5", day: "Sun 12/13", time: "1:00 PM", tv: "CBS" },
      { id: 5, away: "Texans", home: "Commanders", spread: "HOU -3.5", day: "Sun 12/13", time: "1:00 PM", tv: "CBS" },
      { id: 6, away: "Colts", home: "Eagles", spread: "PHI -3.5", day: "Sun 12/13", time: "1:00 PM", tv: "CBS" },
      { id: 7, away: "Chiefs", home: "Bengals", spread: "KC -2.5", day: "Sun 12/13", time: "1:00 PM", tv: "CBS" },
      { id: 8, away: "Saints", home: "Panthers", spread: "CAR -5.5", day: "Sun 12/13", time: "1:00 PM", tv: "FOX" },
      { id: 9, away: "Buccaneers", home: "Ravens", spread: "BAL -2.5", day: "Sun 12/13", time: "1:00 PM", tv: "FOX" },
      { id: 10, away: "Titans", home: "Lions", spread: "DET -8.5", day: "Sun 12/13", time: "1:00 PM", tv: "FOX" },
      { id: 11, away: "Chargers", home: "Raiders", spread: "LV -3.5", day: "Sun 12/13", time: "4:05 PM", tv: "CBS" },
      { id: 12, away: "Rams", home: "49ers", spread: "SF -5.5", day: "Sun 12/13", time: "4:25 PM", tv: "FOX" },
      { id: 13, away: "Giants", home: "Seahawks", spread: "SEA -6.5", day: "Sun 12/13", time: "4:25 PM", tv: "FOX" },
      { id: 14, away: "Bills", home: "Packers", spread: "BUF -2.5", day: "Sun 12/13", time: "8:20 PM", tv: "NBC" },
      { id: 15, away: "Steelers", home: "Jaguars", spread: "JAX -6.5", day: "Mon 12/14", time: "8:15 PM", tv: "ESPN" },
    ],
  },
};

for (let w = 15; w <= 18; w++) {
  WEEKS[w] = { label: `Week ${w}`, startDate: null, games: [] };
}

const ALL_WEEK_NUMS = Array.from({ length: 18 }, (_, i) => i + 1);
const PLAYERS = ["Ryan", "Catherine"];
const PLAYER_COLORS = { Ryan: "#3b82f6", Catherine: "#e879a0" };


/* ─── HELPERS ───────────────────────────────────────────── */

function defaultWeekState(weekNum) {
  const games = WEEKS[weekNum]?.games || [];
  const picks = {};
  PLAYERS.forEach(p => {
    picks[p] = {};
    games.forEach(g => { picks[p][g.id] = { team: null, confidence: null }; });
  });
  return { picks, winners: {} };
}

function calcWeekScore(player, weekState) {
  let s = 0;
  const winners = weekState?.winners || {};
  const picks = weekState?.picks || {};
  Object.entries(winners).forEach(([gid, w]) => {
    const p = picks[player]?.[gid];
    if (p?.team === w && p?.confidence) s += p.confidence;
  });
  return s;
}

function weekIsComplete(weekState, weekNum) {
  const games = WEEKS[weekNum]?.games || [];
  if (games.length === 0) return false;
  const winners = weekState?.winners || {};
  return games.every(g => winners[g.id]);
}

function weekHasGames(weekNum) {
  return (WEEKS[weekNum]?.games || []).length > 0;
}

function detectCurrentWeek() {
  const today = new Date().toISOString().slice(0, 10);
  let current = 1;
  ALL_WEEK_NUMS.forEach(w => {
    if (WEEKS[w].startDate && WEEKS[w].startDate <= today) current = w;
  });
  return current;
}

/* ─── APP ───────────────────────────────────────────────── */

export default function App() {
  const [weekStates, setWeekStates] = useState({});
  const [viewingWeek, setViewingWeek] = useState(detectCurrentWeek());
  const [activePlayer, setActivePlayer] = useState(null);
  const [tab, setTab] = useState("picks");
  const [expandedConf, setExpandedConf] = useState(null);
  const [connected, setConnected] = useState(false);
  const weekStripRef = useRef(null);

  // Subscribe to Firebase — single listener on the root
  useEffect(() => {
    const dbRef = ref(db, "pool");
    const unsub = onValue(dbRef, (snapshot) => {
      const data = snapshot.val();
      if (data?.weeks) {
        setWeekStates(data.weeks);
      }
      setConnected(true);
    }, (error) => {
      console.error("Firebase error:", error);
      setConnected(true); // show app even on error
    });
    return () => unsub();
  }, []);

  // Scroll current week chip into view
  useEffect(() => {
    if (weekStripRef.current) {
      const btn = weekStripRef.current.querySelector(`[data-week="${viewingWeek}"]`);
      if (btn) btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [connected]);

  /* ─── Firebase write helpers ─── */
  const writeWeek = useCallback((weekNum, updater) => {
    const current = weekStates[weekNum] || defaultWeekState(weekNum);
    // Ensure picks and winners are never null
    const safe = {
      ...current,
      picks: current.picks || {},
      winners: current.winners || {},
    };
    const next = updater(safe);
    setWeekStates(prev => ({ ...prev, [weekNum]: next }));
    set(ref(db, `pool/weeks/${weekNum}`), next).catch(console.error);
  }, [weekStates]);

  /* ─── Derived state ─── */
  const week = viewingWeek;
  const weekData = weekStates[week] || defaultWeekState(week);
  const games = WEEKS[week]?.games || [];
  const numGames = games.length;
  const picks = weekData.picks || {};
  const winners = weekData.winners || {};
  const currentWeek = detectCurrentWeek();
  const isComplete = weekIsComplete(weekData, week);

  const usedConfidence = (player) => {
    const s = new Set();
    if (!player || !picks[player]) return s;
    const playerPicks = picks[player] || {};
    Object.values(playerPicks).forEach(p => { if (p?.confidence) s.add(p.confidence); });
    return s;
  };

  const weekScore = (player) => calcWeekScore(player, weekData);

  const seasonScore = (player) => {
    let total = 0;
    ALL_WEEK_NUMS.forEach(w => {
      if (weekStates[w]) total += calcWeekScore(player, weekStates[w]);
    });
    return total;
  };

  const totalAssigned = (player) => {
    let s = 0;
    const playerPicks = picks[player] || {};
    Object.values(playerPicks).forEach(p => { if (p?.confidence) s += p.confidence; });
    return s;
  };

  const picksComplete = (player) => {
    if (!picks[player] || games.length === 0) return false;
    return games.every(g => {
      const p = picks[player][g.id];
      return p?.team && p?.confidence;
    });
  };

  const seasonRecord = (player) => {
    let wins = 0, losses = 0;
    ALL_WEEK_NUMS.forEach(w => {
      const wd = weekStates[w];
      if (!wd) return;
      const wGames = WEEKS[w]?.games || [];
      wGames.forEach(g => {
        const winner = wd.winners?.[g.id];
        const pick = wd.picks?.[player]?.[g.id];
        if (winner && pick?.team) {
          if (pick.team === winner) wins++;
          else losses++;
        }
      });
    });
    return { wins, losses };
  };

  /* ─── Actions ─── */
  const clearPick = (gameId) => {
    if (!activePlayer) return;
    writeWeek(week, (ws) => {
      const newPicks = { ...ws.picks };
      newPicks[activePlayer] = { ...(newPicks[activePlayer] || {}) };
      newPicks[activePlayer][gameId] = { team: null, confidence: null };
      return { ...ws, picks: newPicks };
    });
    setExpandedConf(null);
  };

  const pickTeam = (gameId, team) => {
    if (!activePlayer) return;
    // Tapping the team that's already picked clears the pick entirely
    if (picks[activePlayer]?.[gameId]?.team === team) {
      clearPick(gameId);
      return;
    }
    writeWeek(week, (ws) => {
      const newPicks = { ...ws.picks };
      newPicks[activePlayer] = { ...(newPicks[activePlayer] || {}) };
      newPicks[activePlayer][gameId] = { ...(newPicks[activePlayer][gameId] || {}), team };
      return { ...ws, picks: newPicks };
    });
    setExpandedConf(gameId);
  };

  const pickConfidence = (gameId, val) => {
    if (!activePlayer) return;
    writeWeek(week, (ws) => {
      const newPicks = { ...ws.picks };
      newPicks[activePlayer] = { ...(newPicks[activePlayer] || {}) };
      Object.keys(newPicks[activePlayer]).forEach(gid => {
        if (newPicks[activePlayer][gid]?.confidence === val && String(gid) !== String(gameId)) {
          newPicks[activePlayer][gid] = { ...newPicks[activePlayer][gid], confidence: null };
        }
      });
      newPicks[activePlayer][gameId] = { ...(newPicks[activePlayer][gameId] || {}), confidence: val };
      return { ...ws, picks: newPicks };
    });
    setExpandedConf(null);
  };

  const setWinner = (gameId, team) => {
    writeWeek(week, (ws) => ({
      ...ws,
      winners: { ...ws.winners, [gameId]: team },
    }));
  };

  const clearWinner = (gameId) => {
    writeWeek(week, (ws) => {
      const w = { ...ws.winners };
      delete w[gameId];
      return { ...ws, winners: w };
    });
  };

  const resetWeek = () => {
    if (!window.confirm(`Reset ALL picks and results for Week ${week}?`)) return;
    writeWeek(week, () => defaultWeekState(week));
  };

  /* ─── Grouping ─── */
  const grouped = [];
  let lastDay = null;
  games.forEach(g => {
    if (g.day !== lastDay) { grouped.push({ type: "day", day: g.day }); lastDay = g.day; }
    grouped.push({ type: "game", game: g });
  });

  const ryanWeek = weekScore("Ryan");
  const cathWeek = weekScore("Catherine");
  const ryanSeason = seasonScore("Ryan");
  const cathSeason = seasonScore("Catherine");
  const gamesDecided = Object.keys(winners).length;
  const usedSet = usedConfidence(activePlayer);

  if (!connected) {
    return (
      <div className="app" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", flexDirection: "column" }}>
        <style>{componentCSS}</style>
        <div style={{ width: 32, height: 32, border: "3px solid #1e293b", borderTopColor: "#3b82f6", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
        <p style={{ color: "#5a6b80", marginTop: 12, fontSize: 14 }}>Connecting...</p>
      </div>
    );
  }

  return (
    <div className="app">
      <style>{componentCSS}</style>

      {/* ── HEADER ── */}
      <header className="header">
        <div className="header-left">
          <span className="logo">🏈</span>
          <div>
            <h1 className="title">Pick'em Pool</h1>
            <p className="season">2026 NFL Season</p>
          </div>
        </div>
        <div className="season-scores">
          <div className="season-pill">
            <span className="sp-name">Ryan</span>
            <span className="sp-num" style={{ color: PLAYER_COLORS.Ryan }}>{ryanSeason}</span>
          </div>
          <span className="sp-dash">–</span>
          <div className="season-pill">
            <span className="sp-name">Catherine</span>
            <span className="sp-num" style={{ color: PLAYER_COLORS.Catherine }}>{cathSeason}</span>
          </div>
        </div>
      </header>

      {/* ── WEEK SELECTOR ── */}
      <div className="week-strip-wrap">
        <div className="week-strip" ref={weekStripRef}>
          {ALL_WEEK_NUMS.map(w => {
            const hasGames = weekHasGames(w);
            const wd = weekStates[w];
            const done = wd && weekIsComplete(wd, w);
            const isCurrent = w === currentWeek;
            const isViewing = w === viewingWeek;
            return (
              <button
                key={w} data-week={w}
                className={[
                  "week-chip",
                  isViewing ? "viewing" : "",
                  isCurrent && !isViewing ? "current" : "",
                  done ? "done" : "",
                  !hasGames ? "empty" : "",
                ].filter(Boolean).join(" ")}
                onClick={() => { setViewingWeek(w); setExpandedConf(null); }}
              >
                <span className="wc-num">{w}</span>
                {done && <span className="wc-check">✓</span>}
                {isCurrent && !done && <span className="wc-dot" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── WEEK HEADER BAR ── */}
      <div className="week-header-bar">
        <div className="whb-left">
          <span className="whb-label">{WEEKS[week].label}</span>
          {isComplete && <span className="whb-badge complete">Final</span>}
          {!isComplete && numGames > 0 && <span className="whb-badge live">{gamesDecided}/{numGames} scored</span>}
          {numGames === 0 && <span className="whb-badge upcoming">No games yet</span>}
        </div>
        {numGames > 0 && (
          <div className="whb-week-scores">
            <span style={{ color: PLAYER_COLORS.Ryan, fontWeight: 800 }}>{ryanWeek}</span>
            <span className="whb-sep">–</span>
            <span style={{ color: PLAYER_COLORS.Catherine, fontWeight: 800 }}>{cathWeek}</span>
          </div>
        )}
      </div>

      {/* ── TABS ── */}
      <nav className="tabs">
        {[["picks","Make Picks"],["results","Standings"],["admin","Score Games"]].map(([k,l]) => (
          <button key={k} className={`tab ${tab===k?"active":""}`} onClick={() => setTab(k)}>{l}</button>
        ))}
      </nav>

      {/* ── NO GAMES ── */}
      {numGames === 0 && tab !== "results" && (
        <div className="empty">
          <p className="empty-icon">📅</p>
          <p>No games loaded for {WEEKS[week].label} yet.</p>
        </div>
      )}

      {/* ───────────── PICKS TAB ───────────── */}
      {tab === "picks" && numGames > 0 && (
        <div className="pane">
          <div className="player-bar">
            <span className="player-bar-label">Picking as:</span>
            <div className="player-btns">
              {PLAYERS.map(p => (
                <button key={p}
                  className={`player-btn ${activePlayer === p ? "selected" : ""}`}
                  style={activePlayer === p ? { background: PLAYER_COLORS[p], borderColor: PLAYER_COLORS[p] } : {}}
                  onClick={() => setActivePlayer(p)}
                >{p}</button>
              ))}
            </div>
            {activePlayer && (
              <span className={`completion ${picksComplete(activePlayer) ? "done" : ""}`}>
                {picksComplete(activePlayer) ? "✓ All picks in" : `${usedSet.size}/${numGames} assigned`}
              </span>
            )}
          </div>

          {!activePlayer && (
            <div className="empty">
              <p className="empty-icon">👆</p>
              <p>Select your name above to start picking.</p>
            </div>
          )}

          {activePlayer && (
            <div className="games-list">
              {grouped.map((item, i) => {
                if (item.type === "day") return <div key={item.day} className="day-header">{item.day}</div>;
                const g = item.game;
                const pick = picks[activePlayer]?.[g.id] || {};
                const showConf = expandedConf === g.id && pick.team;
                const winner = winners[g.id];
                const locked = !!winner;
                return (
                  <div key={g.id} className={`game-card ${locked ? "locked" : ""}`}>
                    <div className="game-meta">
                      <span className="game-time">{g.time} · {g.tv}</span>
                      <span className="spread-badge">{g.spread}</span>
                    </div>
                    <div className="matchup-row">
                      <button
                        className={`team-btn ${pick.team === g.away ? "picked" : ""} ${locked && winner === g.away ? "winner" : ""} ${locked && winner !== g.away && pick.team === g.away ? "lost" : ""}`}
                        onClick={() => !locked && pickTeam(g.id, g.away)}
                        disabled={locked}
                      >{g.away}</button>
                      <span className="at-sign">@</span>
                      <button
                        className={`team-btn ${pick.team === g.home ? "picked" : ""} ${locked && winner === g.home ? "winner" : ""} ${locked && winner !== g.home && pick.team === g.home ? "lost" : ""}`}
                        onClick={() => !locked && pickTeam(g.id, g.home)}
                        disabled={locked}
                      >{g.home}</button>
                    </div>
                    {pick.confidence && !showConf && (
                      <div className="conf-display">
                        <span className="conf-number">{pick.confidence}</span>
                        <span className="conf-pts">pts</span>
                        {!locked && <button className="edit-link" onClick={() => setExpandedConf(g.id)}>change</button>}
                        {!locked && <button className="edit-link clear-link" onClick={() => clearPick(g.id)}>clear</button>}
                      </div>
                    )}
                    {showConf && (
                      <div className="conf-picker">
                        <div className="conf-picker-head">
                          <p className="conf-picker-label">Assign confidence (1–{numGames}) · <span style={{color:"#6ee7a0"}}>open</span> · <span style={{color:"#4a5e74"}}>swap from another game</span></p>
                          <button className="edit-link clear-link" onClick={() => clearPick(g.id)}>clear pick</button>
                        </div>
                        <div className="conf-grid">
                          {Array.from({ length: numGames }, (_, i) => i + 1).map(v => {
                            const isUsed = usedSet.has(v) && pick.confidence !== v;
                            const isCurrent = pick.confidence === v;
                            const isAvailable = !isUsed && !isCurrent;
                            return (
                              <button key={v}
                                className={`conf-btn ${isUsed ? "used" : ""} ${isCurrent ? "current" : ""} ${isAvailable ? "available" : ""}`}
                                onClick={() => pickConfidence(g.id, v)}
                              >{v}</button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                    {!pick.team && !showConf && <p className="pick-prompt">Tap a team to pick</p>}
                    {pick.team && !pick.confidence && !showConf && (
                      <button className="assign-btn" onClick={() => setExpandedConf(g.id)}>Assign confidence points →</button>
                    )}
                  </div>
                );
              })}
              <div style={{ height: 40 }} />
            </div>
          )}
        </div>
      )}

      {/* ───────────── RESULTS TAB ───────────── */}
      {tab === "results" && (
        <div className="pane">
          <div className="season-overview">
            <h3 className="so-title">Season Totals</h3>
            <div className="big-scores">
              {PLAYERS.map(p => {
                const ss = seasonScore(p);
                const rec = seasonRecord(p);
                const leading = p === "Ryan" ? ryanSeason > cathSeason : cathSeason > ryanSeason;
                return (
                  <div key={p} className={`big-card ${leading ? "leading" : ""}`} style={{ borderColor: PLAYER_COLORS[p] }}>
                    <p className="big-name">{p}</p>
                    <p className="big-num" style={{ color: PLAYER_COLORS[p] }}>{ss}</p>
                    <p className="big-record">{rec.wins}–{rec.losses}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="week-breakdown">
            <h3 className="wb-title">Week-by-Week</h3>
            <div className="wb-table">
              <div className="wb-head">
                <span className="wb-col-wk">Week</span>
                <span className="wb-col-pl">Ryan</span>
                <span className="wb-col-pl">Catherine</span>
                <span className="wb-col-st">Status</span>
              </div>
              {ALL_WEEK_NUMS.map(w => {
                if (!weekHasGames(w)) return null;
                const wd = weekStates[w] || defaultWeekState(w);
                const r = calcWeekScore("Ryan", wd);
                const c = calcWeekScore("Catherine", wd);
                const done = weekIsComplete(wd, w);
                const wWinners = Object.keys(wd.winners || {}).length;
                const wGames = WEEKS[w].games.length;
                const isViewing = w === viewingWeek;
                return (
                  <div key={w} className={`wb-row ${isViewing ? "wb-viewing" : ""}`} onClick={() => { setViewingWeek(w); setTab("picks"); }}>
                    <span className="wb-col-wk">{w}</span>
                    <span className="wb-col-pl" style={{ color: r >= c && (r > 0 || c > 0) ? PLAYER_COLORS.Ryan : "#5a6b80", fontWeight: r > c ? 800 : 400 }}>{r}</span>
                    <span className="wb-col-pl" style={{ color: c >= r && (r > 0 || c > 0) ? PLAYER_COLORS.Catherine : "#5a6b80", fontWeight: c > r ? 800 : 400 }}>{c}</span>
                    <span className={`wb-col-st ${done ? "st-done" : ""}`}>{done ? "✓ Final" : `${wWinners}/${wGames}`}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {numGames > 0 && (
            <>
              <h3 className="detail-title">{WEEKS[week].label} Detail</h3>
              <div className="results-table">
                <div className="results-head">
                  <span className="col-game">Matchup</span>
                  <span className="col-player">Ryan</span>
                  <span className="col-player">Catherine</span>
                  <span className="col-result">Winner</span>
                </div>
                {games.map(g => {
                  const rp = picks["Ryan"]?.[g.id] || {};
                  const cp = picks["Catherine"]?.[g.id] || {};
                  const w = winners[g.id];
                  const rOk = w && rp.team === w;
                  const cOk = w && cp.team === w;
                  return (
                    <div key={g.id} className="results-row">
                      <span className="col-game">{g.away} @ {g.home}</span>
                      <span className={`col-player ${w ? (rOk ? "correct" : "wrong") : ""}`}>
                        {rp.team ? `${rp.team} (${rp.confidence || "?"})` : "—"}
                      </span>
                      <span className={`col-player ${w ? (cOk ? "correct" : "wrong") : ""}`}>
                        {cp.team ? `${cp.team} (${cp.confidence || "?"})` : "—"}
                      </span>
                      <span className={`col-result ${w ? "decided" : ""}`}>{w || "—"}</span>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {/* ───────────── ADMIN TAB ───────────── */}
      {tab === "admin" && numGames > 0 && (
        <div className="pane">
          <p className="admin-hint">
            Tap the winning team for each completed game. {isComplete ? "All games scored — week is final." : ""}
          </p>
          <div className="games-list">
            {grouped.map((item, i) => {
              if (item.type === "day") return <div key={item.day} className="day-header">{item.day}</div>;
              const g = item.game;
              const w = winners[g.id];
              return (
                <div key={g.id} className="game-card admin-card">
                  <div className="game-meta">
                    <span className="game-time">{g.day} · {g.time}</span>
                    <span className="spread-badge">{g.spread}</span>
                  </div>
                  <div className="matchup-row">
                    <button className={`team-btn admin-btn ${w === g.away ? "admin-winner" : ""}`}
                      onClick={() => setWinner(g.id, g.away)}>{w === g.away && "✓ "}{g.away}</button>
                    <span className="at-sign">@</span>
                    <button className={`team-btn admin-btn ${w === g.home ? "admin-winner" : ""}`}
                      onClick={() => setWinner(g.id, g.home)}>{w === g.home && "✓ "}{g.home}</button>
                    {w && <button className="clear-btn" onClick={() => clearWinner(g.id)}>✕</button>}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="admin-footer">
            <button className="reset-btn" onClick={resetWeek}>Reset Week {week}</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── STYLES ────────────────────────────────────────────── */

const componentCSS = `
  .app {
    max-width: 640px;
    margin: 0 auto;
    min-height: 100vh;
    background: #0f1623;
  }

  .header {
    display: flex; justify-content: space-between; align-items: center;
    padding: 16px 18px 14px;
    background: linear-gradient(135deg, #162032 0%, #0f1623 100%);
    border-bottom: 1px solid #1c2840;
  }
  .header-left { display: flex; align-items: center; gap: 10px; }
  .logo { font-size: 30px; }
  .title { font-size: 19px; font-weight: 900; color: #f0f4f8; letter-spacing: -0.03em; line-height: 1.1; }
  .season { font-size: 12px; color: #5a6b80; font-weight: 500; margin-top: 2px; }
  .season-scores { display: flex; align-items: center; gap: 8px; }
  .season-pill { text-align: center; }
  .sp-name { display: block; font-size: 10px; color: #5a6b80; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; }
  .sp-num { display: block; font-size: 22px; font-weight: 900; line-height: 1.1; }
  .sp-dash { font-size: 12px; color: #3a4658; font-weight: 700; }

  .week-strip-wrap {
    background: #121b2b; border-bottom: 1px solid #1c2840; position: relative;
  }
  .week-strip-wrap::after {
    content: ''; position: absolute; right: 0; top: 0; bottom: 0; width: 32px;
    background: linear-gradient(90deg, transparent, #121b2b); pointer-events: none; z-index: 1;
  }
  .week-strip {
    display: flex; gap: 4px; padding: 10px 12px;
    overflow-x: auto; scrollbar-width: none; -ms-overflow-style: none;
  }
  .week-strip::-webkit-scrollbar { display: none; }
  .week-chip {
    flex-shrink: 0; display: flex; flex-direction: column; align-items: center;
    justify-content: center; position: relative;
    width: 42px; height: 42px; border-radius: 10px;
    border: 1.5px solid #1f3050; background: #172035;
    color: #5a6b80; font-size: 12px; font-weight: 600; transition: all 0.15s;
  }
  .week-chip:hover { border-color: #2d4a6a; }
  .week-chip.viewing {
    background: #3b82f6; color: #fff; border-color: #3b82f6; font-weight: 800;
    box-shadow: 0 0 12px rgba(59,130,246,0.3);
  }
  .week-chip.current { border-color: #f59e0b; }
  .week-chip.done { border-color: #166534; }
  .week-chip.done:not(.viewing) { background: rgba(34,197,94,0.08); }
  .week-chip.empty:not(.viewing) { opacity: 0.35; }
  .wc-num { line-height: 1; }
  .wc-check { font-size: 8px; color: #22c55e; line-height: 1; margin-top: 1px; }
  .week-chip.viewing .wc-check { color: #bbf7d0; }
  .wc-dot { width: 4px; height: 4px; border-radius: 50%; background: #f59e0b; margin-top: 2px; }

  .week-header-bar {
    display: flex; justify-content: space-between; align-items: center;
    padding: 10px 18px; background: #0f1623; border-bottom: 1px solid #1c2840;
  }
  .whb-left { display: flex; align-items: center; gap: 8px; }
  .whb-label { font-size: 15px; font-weight: 800; color: #f0f4f8; }
  .whb-badge {
    font-size: 10px; font-weight: 700; padding: 2px 8px;
    border-radius: 4px; text-transform: uppercase; letter-spacing: 0.03em;
  }
  .whb-badge.complete { background: rgba(34,197,94,0.12); color: #22c55e; }
  .whb-badge.live { background: rgba(59,130,246,0.1); color: #60a5fa; }
  .whb-badge.upcoming { background: rgba(90,107,128,0.15); color: #5a6b80; }
  .whb-week-scores { display: flex; align-items: center; gap: 6px; font-size: 18px; }
  .whb-sep { color: #3a4658; font-size: 14px; font-weight: 500; }

  .tabs { display: flex; background: #121b2b; border-bottom: 1px solid #1c2840; }
  .tab {
    flex: 1; padding: 11px 0; text-align: center;
    background: none; border: none;
    font-size: 13px; font-weight: 600; color: #5a6b80;
    border-bottom: 2.5px solid transparent; transition: color 0.15s, border-color 0.15s;
  }
  .tab:hover { color: #8b97a8; }
  .tab.active { color: #f0f4f8; border-bottom-color: #3b82f6; }

  .player-bar {
    display: flex; align-items: center; gap: 10px;
    padding: 14px 16px; border-bottom: 1px solid #1c2840; flex-wrap: wrap;
  }
  .player-bar-label { font-size: 12px; color: #5a6b80; font-weight: 500; }
  .player-btns { display: flex; gap: 6px; }
  .player-btn {
    padding: 8px 20px; border-radius: 8px;
    border: 1.5px solid #2a3548; background: #172035;
    color: #8b97a8; font-size: 14px; font-weight: 700; transition: all 0.15s;
  }
  .player-btn.selected { color: #fff; }
  .player-btn:not(.selected):hover { border-color: #3b5068; }
  .completion { margin-left: auto; font-size: 11px; font-weight: 600; color: #5a6b80; }
  .completion.done { color: #22c55e; }

  .empty { text-align: center; padding: 64px 24px; color: #4a5568; font-size: 14px; }
  .empty-icon { font-size: 42px; margin-bottom: 8px; }

  .games-list { padding: 0 12px 20px; }
  .day-header {
    padding: 16px 4px 6px; font-size: 11px; font-weight: 700;
    color: #5a6b80; text-transform: uppercase; letter-spacing: 0.05em;
  }

  .game-card {
    background: #172035; border-radius: 12px; padding: 14px 16px;
    margin-bottom: 8px; border: 1px solid #1f3050;
    animation: fadeIn 0.2s ease; transition: opacity 0.2s;
  }
  .game-card.locked { opacity: 0.6; }
  .game-meta { display: flex; justify-content: space-between; margin-bottom: 10px; }
  .game-time { font-size: 11px; color: #4a5e74; font-weight: 500; }
  .spread-badge {
    font-size: 11px; font-weight: 700; color: #f59e0b;
    background: rgba(245,158,11,0.1); padding: 2px 8px; border-radius: 4px;
  }

  .matchup-row { display: flex; align-items: center; gap: 8px; }
  .at-sign { font-size: 12px; color: #3a4658; font-weight: 600; }
  .team-btn {
    flex: 1; padding: 11px 8px; border-radius: 8px;
    border: 1.5px solid #253350; background: #0f1a2e;
    color: #7e8fa3; font-size: 14px; font-weight: 600; transition: all 0.15s;
  }
  .team-btn:not(:disabled):hover { border-color: #3b82f6; color: #b0bfd0; }
  .team-btn.picked { background: #22c55e; color: #071a0d; border-color: #22c55e; font-weight: 800; }
  .team-btn.winner { background: #22c55e; color: #071a0d; border-color: #22c55e; font-weight: 800; }
  .team-btn.lost { background: #7f1d1d; color: #fca5a5; border-color: #991b1b; }

  .conf-display {
    display: flex; align-items: center; gap: 6px;
    margin-top: 10px; padding: 6px 12px;
    background: rgba(59,130,246,0.08); border-radius: 8px;
  }
  .conf-number { font-size: 22px; font-weight: 900; color: #3b82f6; }
  .conf-pts { font-size: 12px; color: #5a6b80; }
  .edit-link {
    margin-left: auto; background: none; border: none;
    color: #4a5e74; font-size: 11px; text-decoration: underline;
  }
  .edit-link:hover { color: #8b97a8; }

  .conf-picker {
    margin-top: 10px; padding: 12px;
    background: #0f1a2e; border-radius: 10px;
    animation: slideUp 0.15s ease;
  }
  .conf-picker-label { font-size: 11px; color: #5a6b80; font-weight: 500; margin-bottom: 8px; }
  .conf-picker-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
  .conf-picker-head .clear-link { margin-left: 0; flex-shrink: 0; }
  .conf-display .clear-link { margin-left: 10px; }
  .clear-link { color: #b45a5a; }
  .clear-link:hover { color: #ef4444; }
  .conf-grid { display: grid; grid-template-columns: repeat(8, 1fr); gap: 5px; }
  .conf-btn {
    padding: 9px 0; border-radius: 6px;
    border: 1.5px solid #253350; background: #172035;
    color: #c5d0de; font-size: 13px; font-weight: 700; transition: all 0.12s;
  }
  .conf-btn:hover { background: #1e3050; border-color: #3b82f6; }
  .conf-btn.available {
    background: rgba(34,197,94,0.06); border-color: #1a4a2e; color: #6ee7a0;
  }
  .conf-btn.available:hover {
    background: rgba(34,197,94,0.15); border-color: #22c55e;
  }
  .conf-btn.used {
    opacity: 0.45; background: #0f1520; color: #4a5e74;
    border-color: #1a2535; border-style: dashed;
  }
  .conf-btn.used:hover {
    opacity: 0.75; background: #1a2535; border-color: #f59e0b;
    color: #f59e0b; border-style: solid;
  }
  .conf-btn.current { background: #3b82f6; color: #fff; border-color: #3b82f6; }

  .pick-prompt { margin-top: 8px; font-size: 12px; color: #3a4658; text-align: center; }
  .assign-btn {
    margin-top: 8px; width: 100%; padding: 9px 0; border-radius: 8px;
    border: 1.5px solid rgba(59,130,246,0.3); background: rgba(59,130,246,0.08);
    color: #60a5fa; font-size: 12px; font-weight: 600; transition: background 0.15s;
  }
  .assign-btn:hover { background: rgba(59,130,246,0.15); }

  .season-overview { padding: 16px 16px 8px; }
  .so-title { font-size: 13px; font-weight: 700; color: #5a6b80; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.04em; }
  .big-scores { display: flex; gap: 12px; }
  .big-card {
    flex: 1; text-align: center; padding: 20px 14px 16px;
    background: #172035; border-radius: 14px;
    border: 2px solid; transition: box-shadow 0.2s;
  }
  .big-card.leading { box-shadow: 0 0 24px -4px rgba(59,130,246,0.2); }
  .big-name { font-size: 14px; font-weight: 700; color: #8b97a8; }
  .big-num { font-size: 44px; font-weight: 900; margin: 4px 0; line-height: 1; }
  .big-record { font-size: 13px; color: #5a6b80; font-weight: 600; margin-top: 4px; }

  .week-breakdown { padding: 12px 16px; }
  .wb-title { font-size: 13px; font-weight: 700; color: #5a6b80; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.04em; }
  .wb-table { border-radius: 10px; overflow: hidden; border: 1px solid #1f3050; }
  .wb-head {
    display: flex; padding: 8px 14px;
    background: #172035; font-size: 10px; font-weight: 700;
    color: #5a6b80; text-transform: uppercase; letter-spacing: 0.04em;
    border-bottom: 1px solid #1f3050;
  }
  .wb-row {
    display: flex; align-items: center; padding: 9px 14px;
    border-bottom: 1px solid #131d2f; background: #121b2b;
    cursor: pointer; transition: background 0.12s;
  }
  .wb-row:hover { background: #182740; }
  .wb-row:last-child { border-bottom: none; }
  .wb-row.wb-viewing { background: rgba(59,130,246,0.08); border-left: 3px solid #3b82f6; }
  .wb-col-wk { flex: 0.6; font-size: 13px; font-weight: 700; color: #8b97a8; }
  .wb-col-pl { flex: 1; text-align: center; font-size: 14px; }
  .wb-col-st { flex: 1; text-align: right; font-size: 11px; color: #5a6b80; font-weight: 600; }
  .wb-col-st.st-done { color: #22c55e; }

  .detail-title { padding: 16px 16px 8px; font-size: 13px; font-weight: 700; color: #5a6b80; text-transform: uppercase; letter-spacing: 0.04em; }
  .results-table { margin: 0 12px 24px; border-radius: 12px; overflow: hidden; border: 1px solid #1f3050; }
  .results-head {
    display: flex; padding: 10px 14px;
    background: #172035; font-size: 10px; font-weight: 700;
    color: #5a6b80; text-transform: uppercase; letter-spacing: 0.04em;
    border-bottom: 1px solid #1f3050;
  }
  .results-row {
    display: flex; align-items: center; padding: 10px 14px;
    border-bottom: 1px solid #131d2f; background: #121b2b;
  }
  .results-row:last-child { border-bottom: none; }
  .col-game { flex: 2.2; font-size: 12px; color: #8b97a8; }
  .col-player { flex: 1.2; text-align: center; font-size: 11px; color: #5a6b80; }
  .col-player.correct { color: #22c55e; font-weight: 700; }
  .col-player.wrong { color: #ef4444; }
  .col-result { flex: 1; text-align: center; font-size: 12px; color: #4a5e74; }
  .col-result.decided { color: #f0f4f8; font-weight: 700; }

  .admin-hint { padding: 18px 16px 8px; font-size: 13px; color: #5a6b80; }
  .admin-winner {
    background: #16a34a !important; color: #fff !important;
    border-color: #16a34a !important; font-weight: 800 !important;
  }
  .clear-btn {
    background: none; border: none; color: #ef4444;
    font-size: 18px; padding: 4px 10px; transition: color 0.15s; flex-shrink: 0;
  }
  .clear-btn:hover { color: #f87171; }
  .admin-footer { padding: 24px; text-align: center; }
  .reset-btn {
    padding: 10px 28px; border-radius: 8px;
    border: 1.5px solid #dc2626; background: rgba(220,38,38,0.08);
    color: #ef4444; font-size: 13px; font-weight: 600; transition: background 0.15s;
  }
  .reset-btn:hover { background: rgba(220,38,38,0.18); }

  .pane { padding-bottom: 20px; }

  @media (max-width: 480px) {
    .conf-grid { grid-template-columns: repeat(4, 1fr); }
    .header { flex-direction: column; align-items: flex-start; gap: 12px; }
    .season-scores { align-self: flex-end; }
    .col-player { font-size: 10px; }
    .week-chip { width: 38px; height: 38px; font-size: 11px; }
  }
`;
