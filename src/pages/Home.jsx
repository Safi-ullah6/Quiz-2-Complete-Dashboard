import React from "react";
import TopText from "../components/TopText";
import Hero from "../components/Hero";
import Collection from "../components/Collection";
import Sellers from "../components/Sellers";
import News from "../components/News";
import Contact from "../components/Contact";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      {/* <TopText /> */}
      <Hero />
      <Collection />
      <Sellers />
      <News />
      <Contact />
    </>
  );
}
