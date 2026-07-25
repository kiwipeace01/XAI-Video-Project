import { Box, Text } from '@chakra-ui/react';

type QuestionOption = {
  description?: string;
  label: string;
  value: string;
};

type QuestionGroupProps = {
  legend: string;
  name: string;
  onChange: (value: string) => void;
  options: QuestionOption[];
  value: string;
};

export function QuestionGroup({ legend, name, onChange, options, value }: QuestionGroupProps) {
  return (
    <Box as="fieldset" className="question-group checkin-question-card">
      <Text as="legend">{legend}</Text>
      <Box className="option-grid">
        {options.map((option) => (
          <label className={value === option.value ? 'option selected' : 'option'} key={option.value}>
            <input
              checked={value === option.value}
              name={name}
              onChange={() => onChange(option.value)}
              type="radio"
              value={option.value}
            />
            <Box className="option-copy">
              <Text as="span" className="option-label">
                {option.label}
              </Text>
              {option.description ? (
                <Text as="span" className="option-description">
                  {option.description}
                </Text>
              ) : null}
            </Box>
          </label>
        ))}
      </Box>
    </Box>
  );
}
