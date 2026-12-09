import { useEffect, useState } from "react";

/** Tiny hash router: #/button -> "button". */
export function useRoute(fallback = "introduction") {
  const read = () => location.hash.replace(/^#\/?/, "").split("#")[0] || fallback;
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => { setRoute(read()); window.scrollTo({ top: 0 }); };
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return route;
}
