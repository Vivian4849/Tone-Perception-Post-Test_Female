/* ============================================================================
   Mandarin Tone Perception Test - POST-TEST CONFIGURATION  (女生版)
   ----------------------------------------------------------------------------
   基于 v2.7 最终版 config.js 生成。
   音频：audio/Perception_post_audio_F (1-48).mp3
         (1-8)  = 练习/post-practice（两版顺序一致，不 shuffle）
         (9-48) = 正式/post（两版各自固定乱序，不雷同）
   答案跟随原音频编号，shuffle 只重排题目呈现顺序。
   两个链接除练习 8 题顺序一致外，正式 40 题顺序不同。
   shuffleItems = false（顺序在本文件里已写死，不再运行时随机）
   ========================================================================== */
window.TONE_TEST_ENDPOINT = "https://script.google.com/macros/s/AKfycbw79VIcIpIDw8RJdzTRlj57qCgG5LFBSs74IN92QwabRNVZtaoToqnG1xJGWboCFAZU/exec";

const SETTINGS = {
  maxPlays: 2,
  shuffleItems: false,
  requireAnswerBeforeNext: true
};

const AUDIO_CONFIG = {
  "post-practice": [
    { audio: "audio/Perception_post_audio_F%20(1).mp3", answer: [4, 1] },   // 练1 nù dāi T4T1
    { audio: "audio/Perception_post_audio_F%20(2).mp3", answer: [3, 1] },   // 练2 kěn dēn T3T1
    { audio: "audio/Perception_post_audio_F%20(3).mp3", answer: [3, 4] },   // 练3 zǎ sào T3T4
    { audio: "audio/Perception_post_audio_F%20(4).mp3", answer: [2, 3] },   // 练4 lái gǎo T2T3
    { audio: "audio/Perception_post_audio_F%20(5).mp3", answer: [1, 2] },   // 练5 gōu nóu T1T2
    { audio: "audio/Perception_post_audio_F%20(6).mp3", answer: [2, 4] },   // 练6 pái cào T2T4
    { audio: "audio/Perception_post_audio_F%20(7).mp3", answer: [4, 2] },   // 练7 nòu bín T4T2
    { audio: "audio/Perception_post_audio_F%20(8).mp3", answer: [1, 3] }   // 练8 māi mǐ T1T3
  ],

  "post": [
    { audio: "audio/Perception_post_audio_F%20(33).mp3", answer: [1, 2] },   // 1 cān nín T1T2
    { audio: "audio/Perception_post_audio_F%20(37).mp3", answer: [4, 1] },   // 2 làn cū T4T1
    { audio: "audio/Perception_post_audio_F%20(45).mp3", answer: [4, 4] },   // 3 nào pèi T4T4
    { audio: "audio/Perception_post_audio_F%20(39).mp3", answer: [4, 4] },   // 4 cà nèi T4T4
    { audio: "audio/Perception_post_audio_F%20(30).mp3", answer: [2, 1] },   // 5 pín pāo T2T1
    { audio: "audio/Perception_post_audio_F%20(36).mp3", answer: [2, 3] },   // 6 mí fǔ T2T3
    { audio: "audio/Perception_post_audio_F%20(42).mp3", answer: [1, 3] },   // 7 nāo tǎn T1T3
    { audio: "audio/Perception_post_audio_F%20(11).mp3", answer: [2, 4] },   // 8 kóu bàn T2T4
    { audio: "audio/Perception_post_audio_F%20(31).mp3", answer: [4, 3] },   // 9 lì kǎn T4T3
    { audio: "audio/Perception_post_audio_F%20(44).mp3", answer: [1, 4] },   // 10 nāo zàn T1T4
    { audio: "audio/Perception_post_audio_F%20(10).mp3", answer: [1, 2] },   // 11 bēn nén T1T2
    { audio: "audio/Perception_post_audio_F%20(35).mp3", answer: [2, 3] },   // 12 páo lǒu T2T3
    { audio: "audio/Perception_post_audio_F%20(13).mp3", answer: [4, 2] },   // 13 pì bén T4T2
    { audio: "audio/Perception_post_audio_F%20(41).mp3", answer: [3, 2] },   // 14 nǎo fén T3T2
    { audio: "audio/Perception_post_audio_F%20(29).mp3", answer: [3, 1] },   // 15 cǎn pēn T3T1
    { audio: "audio/Perception_post_audio_F%20(43).mp3", answer: [3, 3] },   // 16 něi dǎi T3T3
    { audio: "audio/Perception_post_audio_F%20(47).mp3", answer: [1, 1] },   // 17 dēn cāi T1T1
    { audio: "audio/Perception_post_audio_F%20(34).mp3", answer: [4, 3] },   // 18 dèi cěn T4T3
    { audio: "audio/Perception_post_audio_F%20(48).mp3", answer: [3, 4] },   // 19 tǒu nìn T3T4
    { audio: "audio/Perception_post_audio_F%20(22).mp3", answer: [1, 4] },   // 20 bēn nào T1T4
    { audio: "audio/Perception_post_audio_F%20(25).mp3", answer: [3, 1] },   // 21 děn kōu T3T1
    { audio: "audio/Perception_post_audio_F%20(12).mp3", answer: [4, 2] },   // 22 kù tá T4T2
    { audio: "audio/Perception_post_audio_F%20(46).mp3", answer: [1, 1] },   // 23 zān nā T1T1
    { audio: "audio/Perception_post_audio_F%20(18).mp3", answer: [2, 2] },   // 24 pán nóu T2T2
    { audio: "audio/Perception_post_audio_F%20(21).mp3", answer: [2, 2] },   // 25 bái lá T2T2
    { audio: "audio/Perception_post_audio_F%20(24).mp3", answer: [2, 4] },   // 26 sén dàn T2T4
    { audio: "audio/Perception_post_audio_F%20(38).mp3", answer: [2, 1] },   // 27 péi zēn T2T1
    { audio: "audio/Perception_post_audio_F%20(16).mp3", answer: [3, 4] },   // 28 pǎn gèi T3T4
    { audio: "audio/Perception_post_audio_F%20(23).mp3", answer: [4, 4] },   // 29 tù pù T4T4
    { audio: "audio/Perception_post_audio_F%20(32).mp3", answer: [1, 1] },   // 30 dān lāi T1T1
    { audio: "audio/Perception_post_audio_F%20(20).mp3", answer: [2, 2] },   // 31 kán kú T2T2
    { audio: "audio/Perception_post_audio_F%20(17).mp3", answer: [3, 3] },   // 32 nǎo kǔ T3T3
    { audio: "audio/Perception_post_audio_F%20(14).mp3", answer: [3, 4] },   // 33 lǔ dà T3T4
    { audio: "audio/Perception_post_audio_F%20(9).mp3", answer: [4, 3] },   // 34 pài lěi T4T3
    { audio: "audio/Perception_post_audio_F%20(40).mp3", answer: [3, 2] },   // 35 mǎ léi T3T2
    { audio: "audio/Perception_post_audio_F%20(19).mp3", answer: [2, 1] },   // 36 gén dōu T2T1
    { audio: "audio/Perception_post_audio_F%20(15).mp3", answer: [1, 2] },   // 37 sāo gán T1T2
    { audio: "audio/Perception_post_audio_F%20(27).mp3", answer: [1, 3] },   // 38 kā tǎn T1T3
    { audio: "audio/Perception_post_audio_F%20(28).mp3", answer: [4, 1] },   // 39 sù mī T4T1
    { audio: "audio/Perception_post_audio_F%20(26).mp3", answer: [3, 3] }   // 40 cǎo cǒu T3T3
  ]
};
