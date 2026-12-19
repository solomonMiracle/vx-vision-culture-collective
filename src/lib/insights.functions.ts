import { createServerFn } from "@tanstack/react-start";
import { fetchInsightTopics } from "./insights.server";

export const getInsightTopics = createServerFn({ method: "GET" }).handler(async () => ({
  topics: await fetchInsightTopics(),
}));
