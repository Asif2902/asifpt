import { redirect } from "next/navigation";

// The long fact-checked notes moved off the front. The short list lives on the home page.
export default function WorkPage() {
  redirect("/#more");
}
