import React from "react"
import i18n from "../../i18n"
import styled from "styled-components"

const Language = styled.button`
  margin: 0.5em 0.5em 0.5em 0.5em; 
  padding: 0.3em;
  border: none;
  border-radius: 3px;
  color: white;
  background: transparent;

  :hover {
    font-weight:bold;
    text-decoration:underline;
  }
`;

const Wrapper = styled.div`
  color: white;
`;

/**
 * Component to so the user can choose a language manually.
 * The language is however determined automatically from the users browser settings.
 */
function LanguageSwitcher () {
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  }
  return (
    <Wrapper>
      <Language onClick={() => changeLanguage('de')}>de</Language>
      |
      <Language onClick={() => changeLanguage('en')}>en</Language>
    </Wrapper>
  )
}

export default LanguageSwitcher