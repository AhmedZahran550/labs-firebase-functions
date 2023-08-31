import { Resistor } from "./resistor";

export interface Experiment {
  id: string;
  name: string;
  status: "draft" | "online";
  contentStatus: "draft" | "online";
  gameStatus: "draft" | "online";
  timeBetweenAnswers: number;
  lcdTitle: string;
  type?: string;
  subject?: string;
  curriculumType?: string;
  missionStatement: {
    en: string;
    ar: string;
    text?: {
      en: string;
      ar: string;
    };
  };
  steps: Step[];
  componentsKeys: Component[];

  programming: {
    questions: Question[];
  };

  resistors?: Resistor[];

  userInput: {
    readings: [
      {
        maxValue: number;
        minValue: number;
        lcd?: {
          line1: string;
          line2?: string;
        };
      }
    ];
  };

  metadata: {
    inputValidation?: [
      {
        maxValue: string;
        minValue: string;
        lcd?: {
          line1: string;
          line2?: string;
        };
      }
    ];
    resistors?: {
      totalNumber: number;
      type: "random" | "fixed";
      items?: { id: string }[];
    };
  };

  infograph: {
    controlled: InfoGraph[];
    dependent: InfoGraph[];
    independent: InfoGraph[];
  };
  preQuiz: {
    preQuizQuestions: Question[];
    questions?: Question[];
  };
  postQuiz: {
    graph: PostGraph;
    observation: PostQuiz;
    conclusion: PostQuiz;
  };
  modes: {
    viewOnlyMode: {
      enabled: boolean;
    };
    excerciseMode: {
      enabled: boolean;
    };
    virtualMode: {
      enabled: boolean;
    };
    accessibilityMode: {
      enabled: boolean;
    };
  };

  ads: {
    scenes: AdScene[];
  };
}

export interface AdScene {
  speed: number;
  afterStep: number;
  banners: {
    url: string;
  }[];
}
export interface PostGraph {
  questionEn: string;
  questionAr: string;
  text: {
    en: string;
    ar: string;
  };
  graphAnswers: {
    points: Point[];
    correct: boolean;
  }[];
}
export interface Component {
  key: string;
  correct: boolean;
}

export interface Question {
  id: string;
  text?: {
    en: string;
    ar: string;
  };
  isMultipleAnswers: boolean;
  answers: Answer[];
  questionEn: string;
  questionAr: string;
}
interface Answer {
  text?: {
    en: string;
    ar: string;
  };
  en: string;
  ar: string;
  correct: boolean;
}

export interface LocaleContent {
  en: string;
  ar: string;
}
export interface PostQuiz {
  questionAr: string;
  questionEn: string;
  answers: PostAnswer[];
  text: LocaleContent;
}
export interface PostAnswer {
  en: string;
  ar: string;
  text: {
    en: string;
    ar: string;
  };
  correct: boolean;
}

export interface Point {
  x: number;
  y: number;
}
export interface Graph {
  points: Point[];
}
export interface Step {
  id: string;
  // name: string;
  mindUp: {
    title: {
      en: string;
      ar: string;
    };
    summary: {
      en: string;
      ar: string;
    }
  };
  summaryEn: string;
  summaryAr: string;
  summary: {
    text: {
      en: string;
      ar: string;
    };
  };
  details: {
    en: string;
    ar: string;
    text: {
      en: string;
      ar: string;
    };
    graph?: Graph;
  }[];
  avatarHint?: {
    en: string;
    ar: string;
    text: {
      en: string;
      ar: string;
    };
    duration?: number;
  };
  narration?: {
    enUrl?: string;
    arUrl?: string;
  };

  modes?: {
    test?: StepMode;
    summary?: {
      text?: {
        en: string;
        ar: string;
      };
    }
  };
}

interface StepMode {
  summaryEn?: string;
  summaryAr?: string;
  narration?: Step["narration"];
  summary?: {
    text?: {
      en: string;
      ar: string;
    };
  }
  text?: {
    en: string;
    ar: string;
  };
}

export interface InfoGraph {
  textEn: string;
  textAr: string;
  text: LocaleContent;
}
