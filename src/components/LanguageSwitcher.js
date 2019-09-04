import React, { Component } from "react"
import i18n from "../i18n"
import styled from "styled-components"

const Language = styled.button`
    margin: 0.5em 0.5em 0.5em 0; 
    padding: 0.3em;
    border: 1px solid white;
    border-radius: 3px;
    color: white;
    background: transparent;

    :hover {
        text-decoration:underline;
    }
`;

const Wrapper = styled.div`
`;

class LanguageSwitcher extends Component {
    render () {
        const changeLanguage = (lng) => {
            i18n.changeLanguage(lng);
        }
        return (
            <Wrapper>
                <Language onClick={() => changeLanguage('de')}>de</Language>
                <Language onClick={() => changeLanguage('en')}>en</Language>
            </Wrapper>
        )
    }
}

export default LanguageSwitcher