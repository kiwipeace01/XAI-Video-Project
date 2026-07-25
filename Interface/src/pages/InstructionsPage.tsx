import { Box, Button, Text } from '@chakra-ui/react';
import { Section } from '../components/Section';
import { StudyConfig } from '../types/study';

type InstructionsPageProps = {
  config: StudyConfig;
  onBack: () => void;
  onContinue: () => void;
};

export function InstructionsPage({ config, onBack, onContinue }: InstructionsPageProps) {
  return (
    <Section title="Instructions">
      <div className="instruction-grid">
        <Instruction number="1" text="Read each question, watch the video, then provide your initial Yes/No confidence." />
        <Instruction
          number="2"
          text="Confirm your confidence to unlock the AI response and the explanation panels on the right."
        />
        <Instruction
          number="3"
          text="Rate all four explanation types, then rescore your confidence after considering the AI."
        />
      </div>
      <Text className="muted">
        You will complete {config.videos.length} videos with {config.videos[0]?.tasks.length ?? 0} tasks per video. Each
        task contains 16 explanation ratings.
      </Text>
      <Box className="actions split">
        <Button className="secondary" onClick={onBack} type="button">
          Back
        </Button>
        <Button onClick={onContinue} type="button">
          Start Experiment
        </Button>
      </Box>
    </Section>
  );
}

function Instruction({ number, text }: { number: string; text: string }) {
  return (
    <Box className="instruction">
      <Text as="span">{number}</Text>
      <Text>{text}</Text>
    </Box>
  );
}
