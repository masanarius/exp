// 実験用の仮設定。各端末で同じファイルを使ってください。
const CONFIG = {
  googleForm: {
    enabled: true,
    actionUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSd2TzVSdfV8qzxPWlmlFi0L0W_-fCMFafKfMCPkCkamby8GFw/formResponse',
    entries: {
      session_id:'entry.2063314261', player_id:'entry.977636509', player_name:'entry.141825927',
      action:'entry.2079309152', time_stamp:'entry.807811871', elapsed_ms:'entry.969079689',
      trial:'entry.895223218', machine_id:'entry.439060810', ball_color:'entry.1974181575',
      ball_points:'entry.518989351', total_score:'entry.1046537436', remaining_draws:'entry.2111234037',
      remaining_ms:'entry.146961322'
    }
  },
  veins: {
    seed: 20261125,
    baseWeights: [0.35, 0.23, 0.18, 0.14, 0.07, 0.03],
    strength: 3,
    width: 2.2,
    peaksPerColor: 3
  },
  participantCount: 16,
  machinesPerParticipant: 6,
  drawLimit: 96,
  durationMinutes: 30,
  // 白・緑・青・赤・紫・金の順。合計は100。
  distributions: [
    [50, 25, 15, 8, 2, 0],
    [20, 35, 30, 12, 3, 0],
    [15, 15, 25, 35, 9, 1],
    [50, 10, 10, 10, 10, 10],
    [10, 10, 15, 30, 25, 10],
    [35, 20, 20, 15, 7, 3]
  ],
  // 台番号と分布の対応を全端末で固定するための並べ替えシード。
  assignmentSeed: 20261125
};
