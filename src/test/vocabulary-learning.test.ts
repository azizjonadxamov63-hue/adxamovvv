import { describe, it, expect } from "vitest";
import { learningWords, searchWords, quizOptions, dueWords } from "@/lib/vocabularyLearning";
import { scheduleReview } from "@/lib/spacedReview";
import { readFileSync } from "node:fs";

describe("Vocabulary learning", () => {
  it("contains over 100,000 searchable dictionary entries with definitions", () => {
    const index: string[] = JSON.parse(readFileSync("public/dictionary/index.json", "utf8"));
    expect(index.length).toBe(102118);
    const definitions = JSON.parse(readFileSync("public/dictionary/a.json", "utf8"));
    expect(definitions.abandon.length).toBeGreaterThan(10);
    expect(searchWords(index,"abandon")[0]).toBe("abandon");
  });
  it("ranks exact matches first and respects alphabet filters", () => {
    expect(searchWords(["catfish","bobcat","cat","dog"],"CAT")).toEqual(["cat","catfish","bobcat"]);
    expect(searchWords(["cat","dog"],"","D")).toEqual(["dog"]);
  });
  it("retains distinct IELTS words and one correct quiz option", () => {
    expect(new Set(learningWords.map(word => word.word.toLowerCase())).size).toBe(learningWords.length);
    const word = learningWords[0];
    const options = quizOptions(word,learningWords);
    expect(options.length).toBe(4);
    expect(options.filter(option => option === word.meaning)).toHaveLength(1);
    expect(new Set(options).size).toBe(4);
  });
  it("schedules remembered words in one day and forgotten words in ten minutes", () => {
    expect(scheduleReview(undefined,true,1000).due).toBe(86401000);
    expect(scheduleReview(undefined,false,1000).due).toBe(601000);
  });
  it("increases intervals, caps at thirty days, and returns only due reviews", () => {
    const word = learningWords[0];
    const previous = scheduleReview(undefined,true,1000);
    expect(scheduleReview(previous,true,2000).interval).toBe(2);
    expect(scheduleReview({...previous,interval:20},true,2000).interval).toBe(30);
    expect(dueWords([word],{[word.word.toLowerCase()]:previous},previous.due-1)).toEqual([]);
    expect(dueWords([word],{[word.word.toLowerCase()]:previous},previous.due)).toEqual([word]);
  });
});