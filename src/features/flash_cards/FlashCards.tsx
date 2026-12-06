import { Card } from "../../components/ui/card"

import { useQuestionList } from "../../zustand/store"
import { useShallow } from 'zustand/react/shallow'
import { useEffect, useState } from "react";


const FlashCards = () => {
  const { question, currentIndex, nextQuestion, previousQuestion } = useQuestionList(
    useShallow((state) => (
      {
        question: state.question,
        currentIndex: state.currentIndex,
        nextQuestion: state.nextQuestion,
        previousQuestion: state.previousQuestion
      })));
  const [isShowAnswer, setIsShowAnswer] = useState(false)
  const [progress, setProgress] = useState<number>()
  const handleNextQuestion = () => { nextQuestion(); setIsShowAnswer(false); handleProgress() }
  const handlePreviousQuestion = () => { previousQuestion(); setIsShowAnswer(false); handleProgress() }

  const handleProgress = () => {
    const percentage = ((currentIndex + 1) / question.length) * 100;
    setProgress(percentage)
  }

  useEffect(() => {
    handleProgress()
    return
  });


  return (
    <div className="h-100 w-100 rounded-2xl">
      <div className="border-2 h-10 mb-3 p-2 rounded-xl">

        <div style={{ width: `${progress}%` }} className={`bg-amber-200  h-full rounded-md text-center`}>{progress}%</div>
      </div>
      <Card className="flex justify-center items-center bg-amber-100 p-10 h-full" >
        {
          !isShowAnswer ? <p className="text-2xl flex-1">{question[currentIndex].question}</p> : <p className="text-2xl flex-1">{question[currentIndex].answer}</p>
        }

        <div className="flex gap-4">
          <button className=" bg-amber-800 px-4 py-2 rounded-2xl text-white" onClick={handlePreviousQuestion}>previous</button>
          <button className=" bg-amber-800 px-4 py-2 rounded-2xl text-white" onClick={() => setIsShowAnswer((state) => !state)}>Show Answer</button>
          <button className=" bg-amber-800 px-4 py-2 rounded-2xl text-white" onClick={handleNextQuestion}>next</button>
        </div>

      </Card>
    </div>
  )
}

export default FlashCards