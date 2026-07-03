export interface ConsentSection {
  title: string
  paragraphs: string[]
  bullets?: string[]
}

export const consentPageTitle = 'Informed Consent for the Participation of Research'
export const consentStudyTitle =
  'Improving Decision Support Outcomes through Human-Oriented AI Explanation Support'
export const consentStudyMeta = [
  'Study: eIRB # [?]',
  'Principal Investigator(s): Dr. Adolfo Escobedo, arescobe@ncsu.edu',
]

export const consentSections: ConsentSection[] = [
  {
    title: 'What are some general things you should know about research studies?',
    paragraphs: [
      'You are invited to take part in a research study. Your participation in this study is voluntary. You have the right to be a part of this study, to choose not to participate, and to stop participating at any time without penalty. The purpose of this research study is to understand how people use AI-generated recommendations and explanations during visual decision-making tasks. We will use this knowledge to improve decision making and estimates of human operators.',
      'Specific details about the research in which you are invited to participate are contained below. If you do not understand something in this form, please ask the researcher for clarification or more information. If you would like a printed copy, please let the researcher know before leaving the lab space. If, at any time, you have questions about your participation in this research, do not hesitate to contact the researcher(s) named above or the NC State IRB office.',
    ],
  },
  {
    title: 'What is the purpose of this study?',
    paragraphs: [
      'The purpose of the study is to understand how different AI explanation formats affect trust, confidence, perceived reliability, and decision-making.',
    ],
  },
  {
    title: 'Am I eligible to be a participant in this study?',
    paragraphs: [
      'There will be approximately 300 participants in this study.',
      'To be a participant in this study, you must agree to be in the study, be over 18 years of age, and have normal or corrected-to-normal vision.',
      'You cannot participate in this study if you do not want to be in the study, are under 18, do not have normal vision, or are colorblind.',
    ],
  },
  {
    title: 'What will happen if you take part in the study?',
    paragraphs: [
      'If you agree to participate in this study, you will be asked to do all of the following:',
      'The total amount of time that you will be participating in this study is around 1 hour.',
    ],
    bullets: [
      'Complete a visual decision-making task using short driving-related video clips.',
      'For each trial, you will watch a video, answer questions about what you saw, then review the output of an AI-based decision support system and an accompanying explanation based on a still frame from the scene.',
      'Complete questionnaires about your experience during the task, including your perceptions of system performance, trust, confidence, and explanation usefulness.',
    ],
  },
  {
    title: 'Recording and images',
    paragraphs: [
      'No images or audio will be recorded. You do not need to agree to be recorded to participate in this research.',
    ],
  },
  {
    title: 'Risks and benefits',
    paragraphs: [
      'There are minimal risks associated with your participation in this research. As with all research, there is a chance that confidentiality could be compromised; however, we are taking precautions to minimize this risk such as storing data on a password-protected server.',
      'There are no direct benefits to your participation in the research. The indirect benefits are that your data will help us to develop a better understanding of automation use.',
    ],
  },
  {
    title: 'Right to withdraw your participation',
    paragraphs: [
      'You can stop participating in this study at any time for any reason. To stop your participation, please let your research assistant know immediately.',
      'If you choose to withdraw your consent and to stop participating in this research, you can expect that the researcher(s) will redact your data from their data set, securely destroy your data, and prevent future uses of your data for research purposes wherever possible. This is possible in some, but not all, cases.',
    ],
  },
  {
    title: 'Confidentiality, personal privacy, and data management',
    paragraphs: [
      'Trust is the foundation of the participant/researcher relationship. Much of that principle of trust is tied to keeping your information private and in the manner that we have described to you in this form. The information that you share with us will be held in confidence to the fullest extent allowed by law.',
      'Protecting your privacy as related to this research is of utmost importance to us. There are very rare circumstances related to confidentiality where we may have to share information about you. Your information collected in this research study could be reviewed by representatives of the University for purposes such as quality control or safety.',
      'How we manage, protect, and share your data are the principal ways that we protect your personal privacy. Data that will be shared with others about you will be de-identified.',
      'De-identified data is information that at one time could directly identify you, but that we have recorded this data so that your identity is separated from the data. We do not have a master list with your code and real name that connects your information to the research data. When the research concludes, there will be no way your real identity will be linked to the data we publish.',
    ],
  },
  {
    title: 'Future use of your research data',
    paragraphs: [
      'To help maximize the benefits of your participation in this project, by further contributing to science and our community, your survey responses and behavioral data from the visual decision-making task will be stored for future research and may be shared with other people without additional consent from you.',
    ],
  },
  {
    title: 'Compensation',
    paragraphs: [
      'For your participation in the full study, you will receive $6 per half hour of participation (approximately $12 total for a one-hour study).',
      'If you choose to stop participating before completing the study, you will not receive full compensation. If you are unable to complete the study due to technical difficulties and indicate this through the study platform to notify the research team, you may receive partial compensation on a prorated basis, in accordance with Prolific policies.',
    ],
  },
  {
    title: 'What if you have questions about this study?',
    paragraphs: [
      'If you have questions at any time about the study itself or the procedures implemented in this study, you may contact the researcher, Dr. Adolfo Escobedo, arescobe@ncsu.edu, 919-515-1815 or ask your research assistant.',
    ],
  },
  {
    title: 'What if you have questions about your rights as a research participant?',
    paragraphs: [
      'If you have questions about your rights as a participant or are concerned with your treatment throughout the research process, please contact the NC State University IRB Director at IRB-Director@ncsu.edu, 919-515-8754, or fill out a confidential form online at https://research.ncsu.edu/administration/compliance/research-compliance/irb/irb-forms-and-templates/participant-concern-and-complaint-form/.',
    ],
  },
  {
    title: 'Consent To Participate',
    paragraphs: [
      'By completing this consent form electronically, I am affirming that I have read and understand the above information. All of the questions that I had about this research have been answered. I have chosen to participate in this study with the understanding that I may stop participating at any time without penalty or loss of benefits to which I am otherwise entitled. I am aware that I may revoke my consent at any time.',
      'If you consent to participate in this research study, please click the agreement control below to continue to the experiment.',
    ],
  },
]
