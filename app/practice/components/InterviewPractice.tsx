"use client";

import { useState } from "react";
import BackHeader from "../../components/BackHeader";
import { useAppliedJob } from "../../components/jobs";
import { CREAM } from "../../components/tokens";
import { JOB_OPTIONS, QUESTION_COUNT, TECHNICAL_QUESTIONS } from "../data";
import MegaphoneIcon from "./MegaphoneIcon";

type Screen = "picker" | "question" | "complete";

function PrimaryButton({ children, onClick, className = "" }: { children: React.ReactNode; onClick: () => void; className?: string }) {
  return <button type="button" onClick={onClick} className={`cursor-pointer rounded-[5px] bg-[#4F5BF6] px-[11px] text-[15px] font-bold leading-none text-white ${className}`}>{children}</button>;
}

function SetPicker({ onStart }: { onStart: () => void }) {
  const appliedJob = useAppliedJob();
  const jobOptions = [appliedJob.company, ...JOB_OPTIONS.filter((option) => option !== appliedJob.company)];
  const [job, setJob] = useState("");

  return (
    <div className="flex h-full min-h-full flex-col text-black" style={{ backgroundColor: CREAM }}>
      <BackHeader title="Interview Practice" />
      <main className="relative flex-1 px-[25px] pt-[8px]">
        <p className="text-[12px] leading-[15px]">PRACTICING FOR:</p>
        <h2 className="mt-[3px] text-[21px] font-bold leading-[25px]">{appliedJob.company}</h2>
        <select aria-label="Change job" value={job} onChange={(event) => setJob(event.target.value)} className="absolute right-[26px] top-[16px] h-[31px] w-[150px] cursor-pointer appearance-none rounded-[7px] border border-black bg-white px-[10px] text-[14px] leading-none">
          <option value="" disabled>Change job</option>
          {jobOptions.map((option) => <option key={option}>{option}</option>)}
        </select>
        <span aria-hidden="true" className="pointer-events-none absolute right-[37px] top-[23px] text-[15px]">⌄</span>
        <div className="mt-[27px] grid grid-cols-3 gap-[14px]">
          <PracticeCategory title="Technical" topics={["C++", "Python", "Robotics programming"]} count="4 questions" selected />
          <PracticeCategory title="Behavioral" topics={["Teamwork", "People project", "Ownership", "Recovery from failure"]} count="5 questions" />
          <PracticeCategory title={`About ${appliedJob.shortName}`} topics={["Why this company", "City values", "Their products"]} count="3 questions" />
        </div>
        <PrimaryButton onClick={onStart} className="absolute bottom-[25px] right-[28px] h-[31px]">START</PrimaryButton>
      </main>
    </div>
  );
}

function PracticeCategory({ title, topics, count, selected = false }: { title: string; topics: string[]; count: string; selected?: boolean }) {
  return <section className={`h-[184px] rounded-[15px] px-[12px] pt-[10px] ${selected ? "border-2 border-[#1769ff] bg-[#AFC5F7]" : "bg-white"}`}>
    <h3 className="text-[16px] font-bold leading-[19px]">{title}</h3>
    <ul className="mt-[4px] list-disc pl-[15px] text-[12px] leading-[14px]">{topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
    <span className="mt-[11px] inline-flex rounded-[4px] bg-[#d9d9d9] px-[9px] py-[4px] text-[11px] leading-none">{count}</span>
  </section>;
}

function QuestionScreen({ questionIndex, onExit, onPrevious, onNext }: { questionIndex: number; onExit: () => void; onPrevious: () => void; onNext: () => void }) {
  const question = TECHNICAL_QUESTIONS[questionIndex];

  return (
    <div className="flex h-full min-h-full flex-col text-black" style={{ backgroundColor: CREAM }}>
      <header className="flex h-[50px] shrink-0 items-center bg-white px-[20px]">
        <span className="text-[16px] font-bold">Technical Practice: {questionIndex + 1} of {QUESTION_COUNT}</span>
        <div className="ml-[18px] flex gap-[8px]">{Array.from({ length: QUESTION_COUNT }, (_, index) => <span key={index} className={`h-[4px] w-[67px] ${index <= questionIndex ? "bg-[#1687e8]" : "bg-[#a9a9a9]"}`} />)}</div>
        <button type="button" onClick={onExit} className="ml-auto cursor-pointer text-[15px] text-[#004cff]">Exit</button>
      </header>
      <main className="relative flex-1 px-[20px] pt-[14px]">
        <h1 className="max-w-[600px] text-[21px] font-bold leading-[24px]">{question.prompt}</h1>
        <p className="mt-[11px] text-[12px] leading-[15px]">→ {question.detail}</p>
        <p className="mt-[33px] ml-[28px] flex items-center gap-[8px] text-[13px] leading-none"><MegaphoneIcon />Answer out loud.</p>
        <PrimaryButton onClick={onNext} className="absolute bottom-[49px] right-[17px] h-[28px]">✓ Mark as completed</PrimaryButton>
      </main>
      <footer className="flex h-[40px] shrink-0 items-center justify-between bg-white px-[23px] text-[16px] text-[#004cff]">
        <button type="button" onClick={onPrevious} className={questionIndex === 0 ? "invisible" : "cursor-pointer"}>&lt; Previous</button>
        <button type="button" onClick={onNext} className="cursor-pointer">Skip &gt;</button>
      </footer>
    </div>
  );
}

function CompleteScreen({ onDone, onRestart, onRevisit }: { onDone: () => void; onRestart: () => void; onRevisit: (index: number) => void }) {
  const appliedJob = useAppliedJob();
  return (
    <div className="flex h-full min-h-full flex-col text-black" style={{ backgroundColor: CREAM }}>
      <main className="relative flex-1 pl-[56px] pr-[76px] pt-[37px]">
        <div className="flex items-center gap-[11px]"><span className="flex size-[73px] items-center justify-center rounded-full bg-[#6bd57d] text-[47px] text-white">✓</span><h1 className="text-[30px] font-bold leading-none">Practice set complete!</h1></div>
        <p className="absolute left-[141px] top-[88px] text-[20px] leading-[24px]">{appliedJob.company} • Technical • 4 of 4 answered</p>
        <div className="absolute left-[51px] right-[76px] top-[126px] overflow-hidden rounded-[10px] border border-black/60 bg-white">{Array.from({ length: QUESTION_COUNT }, (_, index) => <div key={index} className="flex h-[41px] items-center border-b border-black/60 px-[18px] last:border-0"><span className="text-[22px] leading-none">Question {index + 1}</span><button type="button" onClick={() => onRevisit(index)} className="ml-auto cursor-pointer rounded-[5px] bg-[#ffb391] px-[8px] py-[4px] text-[13px] leading-none">Revisit</button></div>)}</div>
      </main>
      <footer className="flex h-[77px] shrink-0 items-center justify-between bg-white pl-[61px] pr-[36px]"><button type="button" onClick={onDone} className="h-[35px] cursor-pointer rounded-[5px] border border-black bg-[#d9d9d9] px-[13px] text-[20px] font-bold leading-none">Done</button><PrimaryButton onClick={onRestart} className="h-[38px] px-[15px] text-[20px]">Practice these again</PrimaryButton></footer>
    </div>
  );
}

export default function InterviewPractice() {
  const [screen, setScreen] = useState<Screen>("picker");
  const [questionIndex, setQuestionIndex] = useState(0);
  const start = () => { setQuestionIndex(0); setScreen("question"); };
  const next = () => questionIndex === QUESTION_COUNT - 1 ? setScreen("complete") : setQuestionIndex((index) => index + 1);

  if (screen === "picker") return <SetPicker onStart={start} />;
  if (screen === "complete") return <CompleteScreen onDone={() => setScreen("picker")} onRestart={start} onRevisit={(index) => { setQuestionIndex(index); setScreen("question"); }} />;
  return <QuestionScreen questionIndex={questionIndex} onExit={() => setScreen("picker")} onPrevious={() => setQuestionIndex((index) => Math.max(0, index - 1))} onNext={next} />;
}
