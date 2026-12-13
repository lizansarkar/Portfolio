import { getSakuraAssetMap } from "@/lib/sakura-assets";
import { PortfolioShell } from "@/components/PortfolioShell";

export default function HomePage() {
  const assets = getSakuraAssetMap();
  return <PortfolioShell assets={assets} />;
}
