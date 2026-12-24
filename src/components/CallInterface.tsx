import { lazy, Suspense } from "react";

const loadCallInterface = () => import("./LiveCallInterface");
const LiveCallInterface = import.meta.env.SSR ? (await loadCallInterface()).default : lazy(loadCallInterface);

export default function CallInterface(props: React.ComponentProps<typeof LiveCallInterface>) {
  return (
    <Suspense fallback={null}>
      <LiveCallInterface {...props} />
    </Suspense>
  );
}
