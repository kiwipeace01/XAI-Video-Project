import { ReactNode } from 'react';
import { Box, Text } from '@chakra-ui/react';
import { Progress } from './Progress';

type LayoutProps = {
  children: ReactNode;
  currentStep: number;
  isPreview: boolean;
  pageTitle: string;
  progressPercent: number;
  totalSteps: number;
};

export function Layout({ children, currentStep, isPreview, pageTitle, progressPercent, totalSteps }: LayoutProps) {
  return (
    <Box className="study-shell">
      <Box as="header" className="study-header simple">
        <Text as="h1" className="header-title">
          {pageTitle}
        </Text>
      </Box>

      <Box as="main" className="study-main">
        <Progress currentStep={currentStep} progressPercent={progressPercent} totalSteps={totalSteps} />

        {isPreview && (
          <Box as="section" className="notice" role="status">
            Accept the HIT before beginning. MTurk sends a placeholder assignment ID while the task is in preview.
          </Box>
        )}

        {children}
      </Box>
    </Box>
  );
}
