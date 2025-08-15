export interface SM2Result {
  easeFactor: number;
  interval: number;
  repetitions: number;
  nextReview: Date;
}

export function calculateSM2(
  quality: number, // 0-5 (0 = complete blackout, 5 = perfect response)
  easeFactor: number = 2.5,
  interval: number = 1,
  repetitions: number = 0
): SM2Result {
  let newEaseFactor = easeFactor;
  let newInterval = interval;
  let newRepetitions = repetitions;

  if (quality >= 3) {
    // Correct response
    if (repetitions === 0) {
      newInterval = 1;
    } else if (repetitions === 1) {
      newInterval = 6;
    } else {
      newInterval = Math.round(interval * easeFactor);
    }
    newRepetitions = repetitions + 1;
  } else {
    // Incorrect response - restart
    newRepetitions = 0;
    newInterval = 1;
  }

  // Update ease factor
  newEaseFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  
  // Ease factor should not be less than 1.3
  if (newEaseFactor < 1.3) {
    newEaseFactor = 1.3;
  }

  // Calculate next review date
  const nextReview = new Date();
  nextReview.setDate(nextReview.getDate() + newInterval);

  return {
    easeFactor: newEaseFactor,
    interval: newInterval,
    repetitions: newRepetitions,
    nextReview
  };
}

export function mapAnswerToQuality(correct: boolean, responseTime: number, confidence: number): number {
  if (!correct) {
    return responseTime > 30000 ? 0 : 1; // 0 for very slow incorrect, 1 for quick incorrect
  }

  // For correct answers, factor in response time and confidence
  if (responseTime < 5000 && confidence >= 4) {
    return 5; // Perfect response
  } else if (responseTime < 10000 && confidence >= 3) {
    return 4; // Good response
  } else if (responseTime < 20000) {
    return 3; // Correct but hesitant
  } else {
    return 3; // Correct but slow
  }
}

export function getDifficultyMultiplier(difficulty: number): number {
  const multipliers = { 1: 0.8, 2: 1.0, 3: 1.3 };
  return multipliers[difficulty as keyof typeof multipliers] || 1.0;
}

export function shouldMarkAsDifficult(
  totalAttempts: number,
  correctAnswers: number,
  averageResponseTime: number
): boolean {
  const accuracy = correctAnswers / totalAttempts;
  
  // Mark as difficult if accuracy is low or response time is consistently high
  return (
    (totalAttempts >= 3 && accuracy < 0.6) ||
    (totalAttempts >= 5 && averageResponseTime > 25000)
  );
}
