import { Box, Text } from '@chakra-ui/react';
import { LikertQuestion as LikertQuestionType } from '../types/study';

type LikertQuestionProps = {
  name: string;
  onChange: (value: number) => void;
  question: LikertQuestionType;
  value?: number;
};

export function LikertQuestion({ name, onChange, question, value }: LikertQuestionProps) {
  return (
    <Box as="fieldset" className="likert-question">
      <Text as="legend">{question.prompt}</Text>
      <Box className="likert-options">
        {[1, 2, 3, 4, 5].map((rating) => (
          <label className={value === rating ? 'selected' : ''} key={rating}>
            <input
              checked={value === rating}
              name={name}
              onChange={() => onChange(rating)}
              type="radio"
              value={rating}
            />
            <span>{rating}</span>
          </label>
        ))}
      </Box>
      <Box className="scale-labels">
        <Text as="span">{question.lowLabel}</Text>
        <Text as="span">{question.highLabel}</Text>
      </Box>
    </Box>
  );
}
