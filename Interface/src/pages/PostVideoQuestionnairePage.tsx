import { Box, Button, Text } from '@chakra-ui/react';
import { QuestionGroup } from '../components/QuestionGroup';
import { Section } from '../components/Section';
import { PostVideoResponse, StudyVideo } from '../types/study';

type PostVideoQuestionnairePageProps = {
  onBack: () => void;
  onContinue: () => void;
  onResponseChange: (response: PostVideoResponse) => void;
  response: PostVideoResponse;
  video: StudyVideo;
  videoIndex: number;
};

export function PostVideoQuestionnairePage({
  onBack,
  onContinue,
  onResponseChange,
  response,
  video,
}: PostVideoQuestionnairePageProps) {
  const complete = response.justification && response.trust && response.detail && response.addedValue;

  const updateResponse = (partial: Partial<PostVideoResponse>) => {
    onResponseChange({ ...response, ...partial });
  };

  return (
    <Section title="Explanation Check-In">
      <Text className="muted">
        Use this short form after an explanation is shown. It focuses only on how the explanation affected your
        view of the prediction.
      </Text>
      <Text className="muted">
        This form has exactly four items. Each item uses visible 1-5 text anchors. For the detail item, 3 means
        the right amount of detail.
      </Text>

      <QuestionGroup
        legend="How much does the explanation justify the prediction?"
        name={`${video.id}-justification`}
        onChange={(value) => updateResponse({ justification: value })}
        options={[
          { value: '1', label: '1', description: 'Not at all' },
          { value: '2', label: '2', description: 'A little' },
          { value: '3', label: '3', description: 'Moderately' },
          { value: '4', label: '4', description: 'Quite a bit' },
          { value: '5', label: '5', description: 'Completely' },
        ]}
        value={response.justification}
      />

      <QuestionGroup
        legend="How much do you trust the prediction with the explanation?"
        name={`${video.id}-trust`}
        onChange={(value) => updateResponse({ trust: value })}
        options={[
          { value: '1', label: '1', description: 'Do not trust it at all' },
          { value: '2', label: '2', description: 'Trust it a little' },
          { value: '3', label: '3', description: 'Trust it somewhat' },
          { value: '4', label: '4', description: 'Trust it quite a bit' },
          { value: '5', label: '5', description: 'Trust it completely' },
        ]}
        value={response.trust}
      />

      <QuestionGroup
        legend="How would you rate the level of detail in the explanation?"
        name={`${video.id}-detail`}
        onChange={(value) => updateResponse({ detail: value })}
        options={[
          { value: '1', label: '1', description: 'Much too little detail' },
          { value: '2', label: '2', description: 'Slightly too little detail' },
          { value: '3', label: '3', description: 'The right amount of detail' },
          { value: '4', label: '4', description: 'Slightly too much detail' },
          { value: '5', label: '5', description: 'Much too much detail' },
        ]}
        value={response.detail}
      />

      <QuestionGroup
        legend="The explanation added value beyond the prediction alone."
        name={`${video.id}-added-value`}
        onChange={(value) => updateResponse({ addedValue: value })}
        options={[
          { value: '1', label: '1', description: 'Strongly disagree' },
          { value: '2', label: '2', description: 'Disagree' },
          { value: '3', label: '3', description: 'Neither agree nor disagree' },
          { value: '4', label: '4', description: 'Agree' },
          { value: '5', label: '5', description: 'Strongly agree' },
        ]}
        value={response.addedValue}
      />

      <Box className="actions split">
        <Button className="secondary" onClick={onBack} type="button">
          Back
        </Button>
        <Button disabled={!complete} onClick={onContinue} type="button">
          Continue
        </Button>
      </Box>
    </Section>
  );
}
