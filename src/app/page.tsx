import { OverviewView } from "@/components/views/overview";
import { LiveWatch } from "@/components/live/live-watch";
import { ModeSwitch } from "@/components/live/kit";

export default function Page() {
  return <ModeSwitch live={<LiveWatch />} drill={<OverviewView />} />;
}
