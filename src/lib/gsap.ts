"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { TextPlugin } from "gsap/TextPlugin";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

// Single registration point — every animated component imports gsap from here,
// never from "gsap" directly, so plugins are always registered in every chunk.
gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin, ScrambleTextPlugin, TextPlugin, SplitText);

export { gsap, ScrollTrigger, SplitText, useGSAP };
