
export const MoodType = {
  Happy: 'Happy',
  Sad: 'Sad',
  Relaxed: 'Relaxed',
  Energetic: 'Energetic',
  Romantic: 'Romantic',
  Focused: 'Focused'
};

export const ACTIVITIES = {
  Gaming: { label: 'Gaming', emoji: '🎮', query: 'epic gaming phonk electronic', color: '#8B5CF6' },
  Coding: { label: 'Coding', emoji: '💻', query: 'lofi hip hop focus coding beats', color: '#10B981' },
  Work: { label: 'Work', emoji: '💼', query: 'ambient coffee shop jazz study', color: '#3B82F6' }
};

export const MOODS = {
  [MoodType.Happy]: { label: 'Happy', emoji: '☀️', color: '#FBBF24', gradient: 'from-amber-400 via-yellow-500 to-orange-500' },
  [MoodType.Sad]: { label: 'Sad', emoji: '🌧️', color: '#60A5FA', gradient: 'from-blue-600 via-blue-800 to-indigo-950' },
  [MoodType.Relaxed]: { label: 'Relaxed', emoji: '🌿', color: '#34D399', gradient: 'from-emerald-400 via-teal-600 to-cyan-900' },
  [MoodType.Energetic]: { label: 'Energetic', emoji: '⚡', color: '#F87171', gradient: 'from-red-500 via-orange-600 to-rose-900' },
  [MoodType.Romantic]: { label: 'Romantic', emoji: '💖', color: '#F472B6', gradient: 'from-pink-400 via-rose-500 to-fuchsia-900' },
  [MoodType.Focused]: { label: 'Focused', emoji: '🧠', color: '#A78BFA', gradient: 'from-violet-500 via-indigo-700 to-purple-950' }
};

export const LANGUAGES = [
  'Global', 'Hindi', 'English', 'Punjabi', 'Bengali', 'Tamil',
  'Telugu', 'Marathi', 'Gujarati', 'Malayalam', 'Kannada',
  'Urdu', 'Bhojpuri', 'Odia', 'Assamese', 'Spanish'
];
export const DEFAULT_LANGUAGE = 'Hindi';

export const GENRES = [
  'All', 'Pop', 'Rock', 'Hip-Hop', 'Jazz', 'Classical',
  'Country', 'Electronic', 'Reggae', 'Blues', 'Folk',
  'Metal', 'R&B', 'Soul', 'Punk', 'Disco'
];
export const DEFAULT_GENRE = 'All';

export const MOOD_VIDEOS = {
  [MoodType.Happy]: {
    Global: ["ZbZSe6N_BXs", "ru0K8uYEZWw", "OPf0YbXqDm0", "CevxZvSJLk8", "SUBK98MGFdM", "k4yXQkG2s1E"],
    English: ["ZbZSe6N_BXs", "ru0K8uYEZWw", "OPf0YbXqDm0", "CevxZvSJLk8", "09R8_2nJtjg", "nfWlot6h_JM", "PWgvGjAhvIw", "iPUmE-tne5U", "Y66j_BUCbmY", "L0MK7qz13bU"],
    Hindi: ["SUBK98MGFdM", "k4yXQkG2s1E", "1w6dD5eD6Sk", "BddP6PYo2gs", "tLq-M4yP5M0", "l9u8Yb4f5VE", "UPXG46wD73U", "v7K4vGYL9zI", "h7gyjqfc5zI", "0G2VxhV_gHE", "1D4_2B4pXyI", "yJj7_w7j9k8"]
  },
  [MoodType.Sad]: {
    Global: ["hLQl3WQQoQ0", "zABLecsR5UE", "pB-5XG-DbAA", "284Ov7ysmfA", "bzSTpdcs-EI"],
    English: ["hLQl3WQQoQ0", "zABLecsR5UE", "pB-5XG-DbAA", "k4V3Mo61fJM", "H202k7KfZIg", "450p7goxZqg", "viimfQi_pUw", "ZmDBbnmKpqQ", "RgKAFK5djSk", "dsUXAEzaC3Q"],
    Hindi: ["284Ov7ysmfA", "bzSTpdcs-EI", "5Eqb_-j3FDA", "T94PHkuydcw", "Q-dmFw8dD4c", "HqUeSjsYLNU", "8qTkc7fB8sY", "M-Dh58tN8M4", "6MgsHSAcI9k", "yJj7_w7j9k8", "mt9xg0mmt28", "Re5928J0w_k"]
  },
  [MoodType.Relaxed]: {
    Global: ["jfKfPfyJRdk", "UfcAVejslrU", "7wfYIMyS_dI", "TbsKUnY-Z6I", "wF_B_aagLfI"],
    English: ["jfKfPfyJRdk", "UfcAVejslrU", "7wfYIMyS_dI", "tO4dxvguQDk", "OkyrIRyrRdY", "EkHTsc9PU2A", "5qap5aO4i9A", "n61ULEU7CO0", "CcsUYu0PVxY", "lFcSrYy-LoM"],
    Hindi: ["TbsKUnY-Z6I", "wF_B_aagLfI", "6vKgnXMxL2s", "mt9xg0mmt28", "ToXPaTa9yVs", "_iktURk0X-A", "Re5928J0w_k", "8s7J3b7Qk2w", "phJtyi3h1yM", "Ak11s2j_b_4", "Ax0G_P2dSBw", "6MgsHSAcI9k"]
  },
  [MoodType.Energetic]: {
    Global: ["btPJPFnesV4", "_Yhyp-_hX2s", "4NRXx6U8ABQ", "Y4pYg1-Q2dI", "S0e8-0-bF9c"],
    English: ["btPJPFnesV4", "_Yhyp-_hX2s", "4NRXx6U8ABQ", "7wtfhZwyrcc", "IcrbM1l_BoI", "HgzGwKwLmgM", "lDK9QqIzhwk", "fRh_vgS2dFE", "kffacxfA7G4", "BjoDOc5aTzk"],
    Hindi: ["Y4pYg1-Q2dI", "S0e8-0-bF9c", "lJ87yD_8u3U", "1w6dD5eD6Sk", "sK7riqg2mr4", "M3KqqaPcuKg", "Jbn39j-xa-k", "xn4lth0K2mg", "N_K2k1oB1mU", "K4yXQkG2s1E", "SUBK98MGFdM", "tLq-M4yP5M0"]
  },
  [MoodType.Romantic]: {
    Global: ["2Vv-BfVoq4g", "450p7goxZqg", "rtOvBOTyX00", "BddP6PYo2gs", "Ax0G_P2dSBw"],
    English: ["2Vv-BfVoq4g", "450p7goxZqg", "rtOvBOTyX00", "vGJTaP6anOU", "3JWTaaS7LdU", "pDxoj-tDDIU", "lp-EO5I60KA", "09R8_2nJtjg", "RtBbinpK5XI", "izGwDsrQ1eQ"],
    Hindi: ["BddP6PYo2gs", "Ax0G_P2dSBw", "6MgsHSAcI9k", "5Eqb_-j3FDA", "8qTkc7fB8sY", "Q-dmFw8dD4c", "HqUeSjsYLNU", "8s7J3b7Qk2w", "M-Dh58tN8M4", "PA14ZpG7LMc", "TbsKUnY-Z6I", "wF_B_aagLfI"]
  },
  [MoodType.Focused]: {
    Global: ["WPni755-Krg", "jfKfPfyJRdk", "mCDS4YqB_Y", "sjkrrmBnpGE"],
    English: ["WPni755-Krg", "jfKfPfyJRdk", "mCDS4YqB_Y", "sjkrrmBnpGE", "rxQu23d8cQ", "DWcJFNfaw9c", "5qap5aO4i9A", "lTRiuFIWV54", "7NOSDKb0HlU", "9YP_XlD1OZY"],
    Hindi: ["Any-X9P1k5k", "6vKgnXMxL2s", "wF_B_aagLfI", "TbsKUnY-Z6I", "mt9xg0mmt28", "8s7J3b7Qk2w", "5Eqb_-j3FDA", "Ax0G_P2dSBw", "Re5928J0w_k", "phJtyi3h1yM", "6MgsHSAcI9k", "_iktURk0X-A"]
  }
};
