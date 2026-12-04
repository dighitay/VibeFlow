import React, { useEffect, useState } from "react";
import { saveEmotion } from "../services/activityService";

const EmotionDetector = () => {
  const [emotion, setEmotion] = useState("");
  const [confidence, setConfidence] = useState(1);

  /* Example: manual emotion selection OR AI detection */
  const detectEmotion = (detectedEmotion, confidenceValue = 1) => {
    console.log("🎯 Emotion detected in UI:", detectedEmotion); 
    setEmotion(detectedEmotion);
    setConfidence(confidenceValue);

    // 🔥 Save to MongoDB (background, no UI change)
    saveEmotion(detectedEmotion, confidenceValue);
  };

  /* Example buttons (UI stays same logic wise) */
  return (
    <div>
      <h3>Emotion Detector</h3>

      <button onClick={() => detectEmotion("happy", 0.95)}>Happy</button>
      <button onClick={() => detectEmotion("sad", 0.92)}>Sad</button>
      <button onClick={() => detectEmotion("angry", 0.90)}>Angry</button>
      <button onClick={() => detectEmotion("calm", 0.93)}>Calm</button>

      {emotion && (
        <div>
          <p>Detected Emotion: {emotion}</p>
          <p>Confidence: {confidence}</p>
        </div>
      )}
    </div>
  );
};

export default EmotionDetector;
