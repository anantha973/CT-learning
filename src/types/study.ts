export type TopicStatus = 'stub' | 'gold' | 'done';

export type TopicImportance = 1 | 2 | 3;

export type TopicAccent =
  | 'sky'
  | 'teal'
  | 'indigo'
  | 'emerald'
  | 'amber'
  | 'rose'
  | 'violet'
  | 'cyan';

export type PipelineStageId =
  | 'source'
  | 'attenuation'
  | 'acquisition'
  | 'reconstruction'
  | 'display'
  | 'quality';

export type BloomLevel =
  | 'Remember'
  | 'Understand'
  | 'Apply'
  | 'Analyze'
  | 'Evaluate';

export interface LectureSource {
  id: string; // e.g. 'L1'
  number: number;
  title: string;
  filename: string;
  slideCount: number;
  appendixRange?: string;
  notes?: string;
}

export interface SourceCoverageRow {
  id: string;
  lectureId: string;
  slideRange: string;
  sectionTitle: string;
  topicId: string | null;
  status: 'covered' | 'flagged' | 'uncovered';
  note?: string;
}

export interface Concept {
  id: string;
  topicId: string;
  name: string;
  germanTerm?: string;
  definition: string;
  prerequisiteIds: string[];
  sourceTags: string[];
  beyondSlides?: boolean;
}

export interface TopicMeta {
  id: string;
  order: number;
  title: string;
  shortTitle: string;
  goal: string;
  skimMinutes: number;
  deepMinutes: number;
  importance: TopicImportance;
  accent: TopicAccent;
  pipelineStage: PipelineStageId;
  prerequisiteTopicIds: string[];
  sourceLectures: string[];
  status: TopicStatus;
}

export interface SkimBullet {
  text: string;
  sourceTag: string;
}

export interface SkimBoxData {
  bullets: SkimBullet[]; // 5 to 7 bullets
  mustRemember: SkimBullet[]; // 3 must-remember facts
}

export interface KeyTermNote {
  term: string;
  germanTerm?: string;
  note?: string;
}

export interface EquationBlock {
  label?: string;
  latex: string;
  caption?: string;
}

export type HighlightTone = 'accent' | 'emerald' | 'amber' | 'rose' | 'sky';

export interface ContentAnalogy {
  title: string;
  body: string;
}

export interface ContentMiniTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ContentHighlightChip {
  label: string;
  value: string;
  note?: string;
  tone?: HighlightTone;
}

export interface ContentMatrixGrid {
  label: string;
  values: string[][];
  caption?: string;
}

export interface ContentMatrixWalkthrough {
  title: string;
  grids: ContentMatrixGrid[];
}

export interface ContentBlock {
  heading: string;
  body?: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: string[];
  keyTerms?: KeyTermNote[];
  sourceTag: string;
  formula?: string;
  formulas?: EquationBlock[];
  analogy?: ContentAnalogy;
  clinicalPearl?: string;
  memoryHook?: string;
  miniTable?: ContentMiniTable;
  highlights?: ContentHighlightChip[];
  matrixWalkthrough?: ContentMatrixWalkthrough;
  examFocus?: string;
  beyondSlides?: boolean;
  beyondSlidesNote?: string;
  checkWithLecturer?: string;
}

export interface LayeredExplainerData {
  intuition: ContentBlock[];
  technical: ContentBlock[];
  formulasAndEdgeCases: ContentBlock[];
}

export interface FlowStep {
  id: string;
  title: string;
  description: string;
  sourceTag?: string;
}

export interface CompareTableData {
  title: string;
  caption?: string;
  columns: string[];
  rows: {
    criterion: string;
    values: string[];
    sourceTag?: string;
  }[];
}

export interface ExamAnswerItem {
  id: string;
  question: string;
  sourceTag: string;
  oneSentence: string;
  fiveLines: string;
  fullParagraph: string;
  keyTerms: string[];
}

export interface CommonMistakeItem {
  id: string;
  misconception: string;
  correction: string;
  sourceTag: string;
}

export type QuizQuestionType =
  | 'mcq'
  | 'true-false'
  | 'fill-term'
  | 'order-steps'
  | 'match-pairs';

export interface QuizQuestionBase {
  id: string;
  topicId: string;
  type: QuizQuestionType;
  prompt: string;
  explanation: string;
  sourceTag: string;
  bloomLevel: BloomLevel;
  beyondSlides?: boolean;
}

export interface McqQuestion extends QuizQuestionBase {
  type: 'mcq';
  options: string[];
  correctIndex: number;
}

export interface TrueFalseQuestion extends QuizQuestionBase {
  type: 'true-false';
  correctAnswer: boolean;
  justificationKey: string;
}

export interface FillTermQuestion extends QuizQuestionBase {
  type: 'fill-term';
  acceptedAnswers: string[];
  hint?: string;
}

export interface OrderStepsQuestion extends QuizQuestionBase {
  type: 'order-steps';
  correctOrder: string[];
}

export interface MatchPairsQuestion extends QuizQuestionBase {
  type: 'match-pairs';
  pairs: { left: string; right: string }[];
}

export type QuizQuestion =
  | McqQuestion
  | TrueFalseQuestion
  | FillTermQuestion
  | OrderStepsQuestion
  | MatchPairsQuestion;

export interface ExplainBackItem {
  id: string;
  prompt: string;
  sourceTag: string;
  modelAnswer: string;
  rubricPoints: string[];
}

export interface FlaggedSlideNote {
  sourceTag: string;
  issue: string;
}

export interface TopicData {
  meta: TopicMeta;
  skimBox: SkimBoxData;
  concepts: Concept[];
  layered?: LayeredExplainerData;
  flowSteps?: FlowStep[];
  compareTables?: CompareTableData[];
  examQuestions?: ExamAnswerItem[];
  commonMistakes?: CommonMistakeItem[];
  quiz: QuizQuestion[];
  explainBack?: ExplainBackItem[];
  flaggedSlides?: FlaggedSlideNote[];
}

export interface GlossaryEntry {
  id: string;
  term: string;
  germanTerm?: string;
  definition: string;
  topicId: string;
  sourceTag: string;
  beyondSlides?: boolean;
}

export interface FormulaEntry {
  id: string;
  name: string;
  expression: string;
  variables: { symbol: string; meaning: string; unit?: string }[];
  whenUsed: string;
  examTakeaway: string;
  topicId: string;
  sourceTag: string;
}

export type ConfidenceRating = 1 | 2 | 3 | 4 | 5;

export interface TopicProgressState {
  skimmed: boolean;
  deepRead: boolean;
  confidence: ConfidenceRating | null;
  lastStudiedAt: string | null;
  notes: string;
}

export interface LeitnerItemState {
  itemId: string;
  topicId: string;
  kind: 'quiz' | 'flashcard';
  box: 1 | 2 | 3 | 4 | 5;
  dueDate: string; // YYYY-MM-DD
  confidence: ConfidenceRating;
  attempts: number;
  correctCount: number;
  lastReviewedAt: string;
}

export interface TimerSettings {
  focusMinutes: number;
  breakMinutes: number;
}

export interface StudyProgressStore {
  version: 1;
  examDate: string | null; // YYYY-MM-DD
  dailyReviewCap: number;
  theme: 'light' | 'dark';
  timerSettings: TimerSettings;
  topicProgress: Record<string, TopicProgressState>;
  itemReviews: Record<string, LeitnerItemState>;
  writtenDrafts: Record<string, string>;
}

export type AppRoute =
  | { name: 'home' }
  | { name: 'topic'; topicId: string }
  | { name: 'today' }
  | { name: 'exam' }
  | { name: 'notes'; topicId?: string; mode?: 'cheatsheets' | 'combined' }
  | { name: 'plan' }
  | { name: 'coverage' }
  | { name: 'glossary' }
  | { name: 'formulas' }
  | { name: 'search' };
