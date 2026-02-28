import React from "react";
import styled from "styled-components";
import MainVideo from "../assets/Walking Girl.mp4";
import { motion } from "framer-motion";

const VideoContainer = styled.section`
  width: 100%;
  height: 100vh;
  position: relative;

  video {
    width: 100%;
    height: 100vh;
    object-fit: cover;

    @media (max-width: 48em) {
      object-position: center 10%;
    }
  }
  @media (max-width: 30em) {
    object-position: center 50%;
  }
`;

const Title = styled(motion.div)`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 5;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: ${(props) => props.theme.text};

  div {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    line-height: 0.9;
  }

  h1 {
    font-family: "Kaushan Script";
    font-size: calc(3rem + 5vw);
    text-shadow: 2px 2px 4px rgba(0,0,0,0.5); /* subtle dark shadow for readability */

    @media (max-width: 64em) {
      font-size: calc(2.5rem + 4vw);
    }
    @media (max-width: 48em) {
      font-size: calc(2rem + 4vw);
    }
    @media (max-width: 30em) {
      font-size: calc(1.5rem + 3vw);
    }
  }
  h2 {
    font-family: "Sirin Stencil";
    font-size: ${(props) => props.theme.fontlg};
    text-shadow: 1px 1px 2px rgba(0,0,0,0.8);
    font-weight: 300;
    text-transform: capitalize;

    @media (max-width: 30em) {
      font-size: ${(props) => props.theme.fontmd};
      margin-top: 0.5rem;
    }
  }
`;

const container = {
  hidden: {
    opacity: 0,
  },
  show: {
    opacity: 1,

    transition: {
      delayChildren: 5, // 2
      staggerChildren: 0.3,
    },
  },
};
const item = {
  hidden: {
    opacity: 0,
  },
  show: {
    opacity: 1,
  },
};

const CoverVideo = () => {
  return (
    <VideoContainer>
      <Title variants={container} initial="hidden" animate="show">
        <div>
          <motion.h1 variants={item} data-scroll data-scroll-delay="0.13" data-scroll-speed="4">W</motion.h1>
          <motion.h1 variants={item} data-scroll data-scroll-delay="0.12" data-scroll-speed="4">I</motion.h1>
          <motion.h1 variants={item} data-scroll data-scroll-delay="0.11" data-scroll-speed="4">C</motion.h1>
          <motion.h1 variants={item} data-scroll data-scroll-delay="0.10" data-scroll-speed="4">K</motion.h1>
          <motion.h1 variants={item} data-scroll data-scroll-delay="0.09" data-scroll-speed="4">E</motion.h1>
          <motion.h1 variants={item} data-scroll data-scroll-delay="0.08" data-scroll-speed="4">D</motion.h1>
          <motion.h1 variants={item} data-scroll data-scroll-delay="0.07" data-scroll-speed="4">M</motion.h1>
          <motion.h1 variants={item} data-scroll data-scroll-delay="0.06" data-scroll-speed="4">I</motion.h1>
          <motion.h1 variants={item} data-scroll data-scroll-delay="0.05" data-scroll-speed="4">N</motion.h1>
          <motion.h1 variants={item} data-scroll data-scroll-delay="0.04" data-scroll-speed="4">D</motion.h1>
        </div>
        <motion.h2
          variants={item}
          data-scroll
          data-scroll-delay="0.04"
          data-scroll-speed="2"
        >
          Capture. Create. Inspire.
        </motion.h2>
      </Title>
      <video src={MainVideo} type="video/mp4" autoPlay muted loop />
    </VideoContainer>
  );
};

export default CoverVideo;
