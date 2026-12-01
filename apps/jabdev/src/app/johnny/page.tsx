import type { Metadata } from "next";
import { JohnnyStory } from "@/components/johnny/JohnnyStory";

export const metadata: Metadata = {
  title: "Johnny",
  description:
    "Hi, my name is Johnny. The dachshund who taught my human how to care for something, told by me.",
};

export default function JohnnyPage() {
  return <JohnnyStory />;
}
