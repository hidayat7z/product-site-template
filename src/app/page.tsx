import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { About, Features, FinalCTA, Footer, NightBand, Sessions, Steps } from "@/components/sections";
import { FlowDemo } from "@/components/flow-demo";
import { FAQ } from "@/components/faq";
import { ScrollCue } from "@/components/scroll-cue";

export default function Home() {
  return <><Nav/><main><Hero/><About/><Steps/><FlowDemo/><NightBand/><Features/><Sessions/><FAQ/><FinalCTA/></main><Footer/><ScrollCue/></>;
}
