import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { motion } from "framer-motion";
import logoImg from "../assets/Images/logo.png";

const Container = styled.div`
  position: absolute;
  top: 1rem;
  left: 1rem;

  width: 100%;
  color: ${(props) => props.theme.text};
  z-index: 5;

  a {
    display: flex;
    align-items: flex-end;
  }

  svg {
    width: 4rem;
    height: auto;
    overflow: visible;
    stroke-linejoin: round;
    stroke-linecap: round;

    g {
      path {
        stroke: ${(props) => props.theme.text};
      }
    }
  }
`;



const Logo = () => {
  return (
    <Container>
      <Link to="/">
        <motion.img
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 3 }}
          src={logoImg}
          alt="Wickedmind Logo"
          style={{ width: "10rem", height: "auto", borderRadius: "50%", marginRight: "0.5rem" }}
        />
      </Link>
    </Container>
  );
};

export default Logo;
