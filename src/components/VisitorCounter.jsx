
import { useEffect, useState } from "react";
import { COUNTER } from "../data";

export default function VisitorCounter() {
  const code = COUNTER.code.trim();
  const [count, setCount] = useState(null);

  useEffect(() => {
    if (!code) return;

    let script = document.querySelector("script[data-goatcounter]");

    if (!script) {
      script = document.createElement("script");
      script.async = true;
      script.src = "https://gc.zgo.at/count.js";
      script.dataset.goatcounter =
        `https://${code}.goatcounter.com/count`;

      // GoatCounter ignores localhost unless explicitly allowed.
      if (
        location.hostname === "localhost" ||
        location.hostname === "127.0.0.1"
      ) {
        script.dataset.goatcounterSettings =
          JSON.stringify({ allow_local: true });
      }

      document.body.appendChild(script);
    }

    const controller = new AbortController();

    fetch(
      `https://${code}.goatcounter.com/counter/TOTAL.json`,
      { signal: controller.signal }
    )
      .then((response) => response.ok ? response.json() : null)
      .then((data) => {
        if (data?.count !== undefined) {
          setCount(String(data.count).trim());
        }
      })
      .catch(() => {});

    return () => controller.abort();
  }, [code]);

  if (count === null) return null;

  return (
    <p className="visitors">
      Visitors <b>{count}</b>
    </p>
  );
}
