import "server-only";
import type { Source } from "./index";

export const topicSource: Source<"topic"> = {
  async prepare(_userId, { title }) {
    return {
      title,
      parts: [{ input: [{ type: "text", text: `Topic: ${title}` }], rangeHint: "There is no source text. Use well-known facts. start and end are always 0.", span: null }],
    };
  },
  async lessonInput(book) {
    return [{ type: "text", text: `Course topic: ${book.title}. There is no source text. Use only well-known facts, and leave out what you are not sure about.` }];
  },
};
