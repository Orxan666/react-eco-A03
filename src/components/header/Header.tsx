import React, { useEffect, useRef } from "react";
import "./header.scss";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/images/eco-logo.png";
import userIcon from "../../assets/images/user-icon.png";
import { Container, Row } from "reactstrap";
import { FaHeart } from "react-icons/fa";

import { IoMdBasket } from "@react-icons/all-files/io/IoMdBasket";
const nav_links = [
  {
    path: "",
    display: "Home",
  },
  {
    path: "shop",
    display: "Shop",
  },
  {
    path: "cart",
    display: "Cart",
  },
];

const Header = () => {
  const menuRef = useRef(null);
  const headerRef = useRef(null);




  return (
    <header className="header" ref={headerRef}>
      <Container>
        <Row>
          <div className="nav__wrapper">
            <Link to={"/"}>
              <div className="logo">
                <img src={logo} alt="" />
                <div>
                  <h1>SILVERSTORE</h1>
                </div>
              </div>
            </Link>
            <div className="navigation" ref={menuRef}>
              <ul className="menu">
                {nav_links.map((item, index) => {
                  return (
                    <li className="nav__item" key={index}>
                      <NavLink
                        to={item.path}
                        className={(navClass) =>
                          navClass.isActive ? "nav__active" : ""
                        }
                      >
                        {item.display}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="nav__icons">
              <div className="fav__icon">
                <FaHeart />

                <span className="badge">1</span>
              </div>
              <div className="cart__icon">
                <IoMdBasket />
                <span className="badge">0</span>
              </div>
              <span className="user__icon">
                <img   src={userIcon} alt="" />
              </span>
              <div className="mobile__menu">
                <span >
                  <i className="ri-menu-line"></i>
                </span>
              </div>
            </div>
          </div>
        </Row>
      </Container>
    </header>
  );
};

export default Header;
