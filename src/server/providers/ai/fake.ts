import "server-only";
import type { AiModel, AiRequest } from "./index";
import { SAMPLES } from "./samples";

/** Ready answers for tests. No network and no cost. */

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
const promptOf = (request: AiRequest) => request.input.map((i) => (i.type === "text" ? i.text : "")).join("\n");

function answer(request: AiRequest): unknown {
  const prompt = promptOf(request);
  if (request.purpose === "outline") {
    return { title: "AWS Cloud Basics", lessons: SAMPLES.map((s) => ({ title: s.title, summary: s.summary, start: 1, end: 3 })) };
  }
  if (request.purpose === "explain") {
    const [first, ...rest] = SAMPLES[0].lesson.ideas;
    return { right: [first], missing: rest };
  }
  const sample = SAMPLES.find((s) => prompt.includes(`Lesson title: ${s.title}`)) ?? SAMPLES[0];
  return {
    ...sample.lesson,
    ...(prompt.includes("Earlier version") && { concept: sample.otherConcept }),
    ...(request.system.includes("cricket") && { example: sample.cricket, exampleUsesInterest: true }),
  };
}

export const fakeModel: AiModel = {
  async json(_model, request) {
    await wait(800);
    return { text: JSON.stringify(answer(request)), inputTokens: 1, outputTokens: 1 };
  },
  async *stream(_model, _request, onUsage) {
    for (const word of ["Yeh ", "test ", "ka ", "jawab ", "hai."]) {
      await wait(30);
      yield word;
    }
    onUsage({ inputTokens: 1, outputTokens: 1 });
  },
};
