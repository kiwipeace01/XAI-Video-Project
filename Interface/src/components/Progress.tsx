import { Box, HStack, Text } from '@chakra-ui/react';

type ProgressProps = {
  currentStep: number;
  progressPercent: number;
  totalSteps: number;
};

export function Progress({ currentStep, progressPercent, totalSteps }: ProgressProps) {
  return (
    <Box className="progress-wrap" aria-label="Study progress">
      <Box className="progress-track">
        <Box className="progress-fill" style={{ width: `${progressPercent}%` }} />
      </Box>
      <HStack as="ol" className="progress-steps">
        <Text as="li" className="active">
          Step {currentStep} of {totalSteps}
        </Text>
      </HStack>
    </Box>
  );
}
