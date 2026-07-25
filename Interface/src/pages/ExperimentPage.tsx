import { useEffect, useRef, useState } from 'react';
import { Box, Button, Text } from '@chakra-ui/react';
import { ConfidenceSlider } from '../components/ConfidenceSlider';
import { ExplanationCard } from '../components/ExplanationCard';
import { Section } from '../components/Section';
import { VideoPlayer } from '../components/VideoPlayer';
import { StudyConfig, StudyTask, StudyVideo, TaskResponse } from '../types/study';

type ExperimentPageProps = {
  config: StudyConfig;
  onBack: () => void;
  onContinue: () => void;
  onResponseChange: (response: TaskResponse) => void;
  response: TaskResponse;
  task: StudyTask;
  taskIndex: number;
  video: StudyVideo;
  videoIndex: number;
};

export function ExperimentPage({
  config,
  onBack,
  onContinue,
  onResponseChange,
  response,
  task,
  taskIndex,
  video,
  videoIndex,
}: ExperimentPageProps) {
  const [openExplanationId, setOpenExplanationId] = useState<string | null>(task.explanations[0]?.id ?? null);
  const [rightPaneHeight, setRightPaneHeight] = useState<number | null>(null);
  const leftPaneRef = useRef<HTMLDivElement | null>(null);
  const explanationRatingsComplete = task.explanations.every((explanation) =>
    config.likertQuestions.every((question) => Boolean(response.explanationRatings[explanation.id]?.[question.id])),
  );
  const explanationsSubmitted = response.explanationsSubmitted ?? false;
  const canContinue = response.initialConfidenceConfirmed && explanationsSubmitted;
  const rightSideVisible = response.initialConfidenceConfirmed;

  const updateResponse = (partial: Partial<TaskResponse>) => {
    onResponseChange({ ...response, ...partial });
  };

  const updateRating = (explanationId: string, questionId: string, value: number) => {
    const nextExplanationRatings = {
      ...response.explanationRatings,
      [explanationId]: {
        ...response.explanationRatings[explanationId],
        [questionId]: value,
      },
    };

    updateResponse({
      explanationRatings: nextExplanationRatings,
    });

    const answeredCount = getAnsweredCount(nextExplanationRatings[explanationId]);
    if (answeredCount >= config.likertQuestions.length && openExplanationId === explanationId) {
      const nextOpenExplanation = task.explanations.find(
        (explanation) => getAnsweredCount(nextExplanationRatings[explanation.id]) < config.likertQuestions.length,
      );
      setOpenExplanationId(nextOpenExplanation?.id ?? null);
    }
  };

  useEffect(() => {
    setOpenExplanationId(task.explanations[0]?.id ?? null);
  }, [task.id]);

  useEffect(() => {
    const leftPane = leftPaneRef.current;
    if (!leftPane) {
      return;
    }

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) {
        return;
      }
      setRightPaneHeight(entry.contentRect.height);
    });

    observer.observe(leftPane);
    return () => observer.disconnect();
  }, []);

  return (
    <Section title="Experiment">
      <Box className="experiment-layout">
        <Box className="experiment-left" ref={leftPaneRef}>
          <Box className="question-panel">
            <Text className="eyebrow">
              Video {videoIndex + 1} of {config.videos.length} · Task {taskIndex + 1} of {video.tasks.length}
            </Text>
            <h3>{task.question}</h3>
          </Box>

          <VideoPlayer label={video.title} posterSrc={video.posterSrc} src={video.videoSrc} />

          <Box
            className={
              response.initialConfidenceConfirmed
                ? 'confidence-panel initial-confidence locked'
                : 'confidence-panel initial-confidence'
            }
          >
            <Text className="eyebrow">Initial Confidence</Text>
            <ConfidenceSlider
              disabled={response.initialConfidenceConfirmed}
              onChange={(value) => updateResponse({ initialConfidence: value })}
              value={response.initialConfidence}
            />
            <Button
              disabled={response.initialConfidenceConfirmed}
              onClick={() => updateResponse({ initialConfidenceConfirmed: true })}
              type="button"
            >
              {response.initialConfidenceConfirmed ? 'Initial Confidence Locked' : 'Confirm Confidence'}
            </Button>
          </Box>

          {response.initialConfidenceConfirmed && (
            <Box className="ai-response">
              <Text className="eyebrow">AI Response</Text>
              <Text>{task.aiResponse}</Text>
            </Box>
          )}
        </Box>

        <Box
          className={rightSideVisible ? 'experiment-right visible' : 'experiment-right'}
          style={rightPaneHeight ? { maxHeight: `${rightPaneHeight}px` } : undefined}
        >
          {response.initialConfidenceConfirmed
            ? task.explanations.map((explanation) => (
                <Box key={explanation.id}>
                  <ExplanationCard
                    answeredCount={getAnsweredCount(response.explanationRatings[explanation.id])}
                    explanation={explanation}
                    isComplete={
                      getAnsweredCount(response.explanationRatings[explanation.id]) >= config.likertQuestions.length
                    }
                    isOpen={openExplanationId === explanation.id}
                    onRatingChange={(questionId, value) => updateRating(explanation.id, questionId, value)}
                    onToggle={() =>
                      setOpenExplanationId((current) => (current === explanation.id ? null : explanation.id))
                    }
                    questions={config.likertQuestions}
                    ratings={response.explanationRatings[explanation.id] ?? {}}
                  />
                </Box>
              ))
            : null}
          {explanationRatingsComplete && !explanationsSubmitted && (
            <Button onClick={() => updateResponse({ explanationsSubmitted: true })} type="button">
              Submit Explanations
            </Button>
          )}
          {explanationsSubmitted && (
            <Box className="confidence-panel final">
              <Text className="final-confidence-copy">
                Having viewed the AI model&apos;s prediction and explanations, drag the slider to indicate your final
                confidence score for the original question &quot;{task.question}&quot;
              </Text>
              <ConfidenceSlider
                onChange={(value) => updateResponse({ finalConfidence: value })}
                value={response.finalConfidence}
              />
            </Box>
          )}
        </Box>
      </Box>

      <Box className="actions split">
        <Button className="secondary" onClick={onBack} type="button">
          Back
        </Button>
        <Button disabled={!canContinue} onClick={onContinue} type="button">
          Continue
        </Button>
      </Box>
    </Section>
  );
}

function getAnsweredCount(explanationRatings?: Record<string, number>) {
  return Object.values(explanationRatings ?? {}).filter((value) => typeof value === 'number').length;
}
