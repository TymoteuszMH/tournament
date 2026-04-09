export interface FaqState{
    loading: boolean;
    faqs: Faq[]
}

export interface Faq{
    id?: string;
    question: string;
    anwser: string;
    visible: boolean;
}
