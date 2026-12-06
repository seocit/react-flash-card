import { create } from 'zustand'
import { type FlashcardCardListType, flashCardList } from  "../features/flash_cards/QuestionList"

interface QuestionState {
    question: FlashcardCardListType[]
    currentIndex: number

    nextQuestion: () => void
    previousQuestion: () => void
}

export const useQuestionList = create<QuestionState>()((set) => (
    {
        question: flashCardList,
        currentIndex: 0,
        nextQuestion: () => set(
            (state) => ({
                currentIndex: Math.min(
                    state.currentIndex++,
                    state.question.length - 1)

                
            })
        ),
        previousQuestion: () => set(
            (state) => ({
                currentIndex: Math.max(
                    state.currentIndex--,
                    0)
            })
        ),

        

    }
)
)

