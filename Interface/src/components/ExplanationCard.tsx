import { Box, Button, Text } from '@chakra-ui/react';
import { ExplanationType, LikertQuestion as LikertQuestionType } from '../types/study';
import { LikertQuestion } from './LikertQuestion';
import { VideoPlayer } from './VideoPlayer';

type ExplanationCardProps = {
  answeredCount: number;
  explanation: ExplanationType;
  isComplete: boolean;
  isOpen: boolean;
  onRatingChange: (questionId: string, value: number) => void;
  onToggle: () => void;
  questions: LikertQuestionType[];
  ratings: Record<string, number>;
};

export function ExplanationCard({
  answeredCount,
  explanation,
  isComplete,
  isOpen,
  onRatingChange,
  onToggle,
  questions,
  ratings,
}: ExplanationCardProps) {
  return (
    <Box as="article" className="explanation-card">
      <Button
        aria-expanded={isOpen}
        className="explanation-toggle"
        disabled={isComplete}
        onClick={onToggle}
        type="button"
      >
        <Text as="span">
          {explanation.title} ({answeredCount}/{questions.length})
        </Text>
        <Text as="strong">{isComplete ? '✓' : isOpen ? '−' : '+'}</Text>
      </Button>
      <Box className={isOpen ? 'explanation-content open' : 'explanation-content'}>
        {isOpen && (
          <Box className="explanation-body">
            <VideoPlayer label={explanation.title} src={explanation.videoSrc} />
            <Box className="likert-list">
              {questions.map((question) => (
                <LikertQuestion
                  key={question.id}
                  name={`${explanation.id}-${question.id}`}
                  onChange={(value) => onRatingChange(question.id, value)}
                  question={question}
                  value={ratings[question.id]}
                />
              ))}
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
}
