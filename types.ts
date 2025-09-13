export interface ReviewItem {
    line: number;
    type: string;
    description: string;
    suggestion: string;
}

export interface BestPractice {
    topic: string;
    description: string;
    example: string;
}

export interface ReviewResult {
    bugs: ReviewItem[];
    improvements: ReviewItem[];
    bestPractices: BestPractice[];
    correctedCode: string;
}

export interface HistoryItem {
    id: string;
    timestamp: string;
    language: string;
    code: string;
    result: ReviewResult;
}

export enum OutputTab {
    Bugs = "Bugs Found",
    Improvements = "Improvements & Suggestions",
    BestPractices = "Best Practices & Style Guide",
}