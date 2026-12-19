import { GameView } from "@/components/pages/GameView";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/game",
  title: "The Game",
  description:
    "How MORAINGY is designed: combat built on rhythm, distance and stamina, planned modes, and the honest status of every feature.",
});

export default function Page() {
  return <GameView />;
}
