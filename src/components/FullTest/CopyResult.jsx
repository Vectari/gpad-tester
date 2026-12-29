import { useState } from "react";
import { Button } from "./FullTest.styles";

// Plain text which can be pasted into a message or a repair note
export function CopyResult({ name, tests, results }) {
  const [status, setStatus] = useState("");

  const copy = async () => {
    const text = [
      "GPadTester.com - PlayStation controller test",
      `Controller: ${name}`,
      `Date: ${new Date().toLocaleDateString("en-GB")}`,
      ...tests.map((test) => `${test.name}: ${results[test.id] || "not tested"}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied");
    } catch {
      setStatus("Copying failed");
    }
  };

  return <Button onClick={copy}>{status || "Copy result"}</Button>;
}
