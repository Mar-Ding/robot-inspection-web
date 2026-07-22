import { InspectionOverviewClient } from "../components/inspection/InspectionOverviewClient";

export const metadata = {
  title: "巡检任务总览｜内嵌网页",
  description: "适合嵌入到业务系统中的巡检任务总览页面",
};

export default function InspectionPage() {
  return <InspectionOverviewClient />;
}
