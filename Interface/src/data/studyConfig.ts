import video1Src from '../../video-1.mp4';
import { StudyConfig } from '../types/study';

function resolveVideoSource(fileName: string) {
  if (fileName === 'video-1.mp4') {
    return video1Src;
  }

  return `/${fileName}`;
}

const explanationTypes = [
  {
    id: 'anchor',
    title: 'Anchor Explanation',
    description: 'Anchor explanation video.',
    videoSrc: 'saliency-placeholder.mp4',
  },
  {
    id: 'gradcam',
    title: 'GradCAM Explanation',
    description: 'GradCAM explanation video.',
    videoSrc: 'counterfactual-placeholder.mp4',
  },
  {
    id: 'counterfactual',
    title: 'Counterfactual Explanation',
    description: 'Counterfactual explanation video.',
    videoSrc: 'temporal-placeholder.mp4',
  },
  {
    id: 'similarity',
    title: 'Similarity Explanation',
    description: 'Similarity explanation video.',
    videoSrc: 'concept-placeholder.mp4',
  },
];

export const studyConfig: StudyConfig = {
  studyId: 'xai-video-mturk-pilot',
  title: 'XAI Video Evaluation',
  estimatedDuration: '20-25 minutes',
  videos: Array.from({ length: 4 }, (_, videoIndex) => {
    const videoNumber = videoIndex + 1;

    return {
      id: `video-${videoNumber}`,
      title: `Video ${videoNumber}`,
      videoSrc: resolveVideoSource(`video-${videoNumber}.mp4`),
      posterSrc: '/background.svg',
      tasks: Array.from({ length: 2 }, (_, taskIndex) => {
        const taskNumber = taskIndex + 1;

        return {
          id: `video-${videoNumber}-task-${taskNumber}`,
          title: `Task ${taskNumber}`,
          question: 'Are any of the pedestrians carrying a green umbrella in this video?',
          aiResponse: 'There is a 9% probability that a green umbrella is present in this video',
          explanations: explanationTypes.map((explanation) => ({
            ...explanation,
            videoSrc: resolveVideoSource(
              explanation.videoSrc.replace('placeholder', `video-${videoNumber}-task-${taskNumber}`),
            ),
          })),
        };
      }),
    };
  }),
  likertQuestions: [
    {
      id: 'justification',
      prompt: 'How much does this explanation justify the prediction?',
      lowLabel: 'Not at all',
      highLabel: 'Completely',
    },
    {
      id: 'trust',
      prompt:
        'How much do you trust the prediction with the explanation? 1 = do not trust it at all, 5 = trust it completely',
      lowLabel: 'Do not trust it at all',
      highLabel: 'Trust it completely',
    },
    {
      id: 'detail',
      prompt: 'How would you rate the level of detail in the explanation? This scale is centered on 3',
      lowLabel: 'Much too little detail',
      highLabel: 'Much too much detail',
    },
    {
      id: 'complete',
      prompt: 'The explanation added value beyond the prediction alone. 1 = strongly disagree, 5 = strongly agree',
      lowLabel: 'Strongly disagree',
      highLabel: 'Strongly agree',
    },
  ],
};
