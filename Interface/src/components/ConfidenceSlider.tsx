import { Box, Text } from '@chakra-ui/react';

type ConfidenceSliderProps = {
  disabled?: boolean;
  label?: string;
  onChange: (value: number) => void;
  value: number;
};

export function ConfidenceSlider({ disabled = false, label, onChange, value }: ConfidenceSliderProps) {
  return (
    <Box as="label" className="confidence-control">
      {label ? <Text as="span">{label}</Text> : null}
      <Box className="confidence-readout">
        <Text as="strong">{value}%</Text>
      </Box>
      <input
        aria-label={label ?? 'Confidence slider'}
        disabled={disabled}
        max="100"
        min="0"
        onChange={(event) => onChange(Number(event.target.value))}
        type="range"
        value={value}
      />
      <Box className="scale-labels">
        <Text as="span">No, 0%</Text>
        <Text as="span">Yes, 100%</Text>
      </Box>
    </Box>
  );
}
